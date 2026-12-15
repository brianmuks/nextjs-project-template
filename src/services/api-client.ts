import type { z } from "zod";
import { appConfig } from "@config/app-config";
import type { ApiResult } from "@/types/common";

const DEFAULT_TIMEOUT_MS = 15_000;
const NO_CONTENT_STATUSES = new Set([204, 205]);

export type ApiClientOptions<TSchema extends z.ZodType = z.ZodType> = Omit<
  RequestInit,
  "body"
> & {
  /** Plain objects are sent as JSON; FormData, Blob, URLSearchParams and strings are sent as-is. */
  body?: unknown;
  /** Validates the response payload. Prefer passing one for every external API. Skipped for 204/205 (data is null). */
  schema?: TSchema;
  /** Aborts the request after this many milliseconds. Defaults to 15s. */
  timeoutMs?: number;
};

export class ApiClientError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly payload: unknown,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

function isRawBody(body: unknown): body is BodyInit {
  return (
    typeof body === "string" ||
    body instanceof FormData ||
    body instanceof Blob ||
    body instanceof URLSearchParams ||
    body instanceof ArrayBuffer ||
    ArrayBuffer.isView(body) ||
    body instanceof ReadableStream
  );
}

async function parseResponse(response: Response) {
  if (NO_CONTENT_STATUSES.has(response.status)) {
    return null;
  }

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

export async function apiClient<T, TSchema extends z.ZodType = z.ZodType<T>>(
  path: string,
  {
    body,
    schema,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal,
    headers,
    ...init
  }: ApiClientOptions<TSchema> = {},
): Promise<ApiResult<T>> {
  const url = /^https?:\/\//i.test(path)
    ? path
    : `${appConfig.apiBaseUrl}${path}`;

  const requestHeaders = new Headers(headers);
  let requestBody: BodyInit | undefined;

  if (body !== undefined) {
    if (isRawBody(body)) {
      requestBody = body;
    } else {
      requestBody = JSON.stringify(body);
      if (!requestHeaders.has("content-type")) {
        requestHeaders.set("content-type", "application/json");
      }
    }
  }

  if (!requestHeaders.has("accept")) {
    requestHeaders.set("accept", "application/json");
  }

  const timeoutSignal = AbortSignal.timeout(timeoutMs);

  const response = await fetch(url, {
    ...init,
    headers: requestHeaders,
    body: requestBody,
    signal: signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal,
  });

  const payload = await parseResponse(response);

  if (!response.ok) {
    throw new ApiClientError(
      `Request to ${path} failed with status ${response.status}`,
      response.status,
      payload,
    );
  }

  // 204/205 have no body by definition, so there's nothing to validate.
  if (schema && payload !== null) {
    const result = schema.safeParse(payload);
    if (!result.success) {
      throw new ApiClientError(
        `Unexpected response shape from ${path}`,
        response.status,
        payload,
      );
    }
    return { data: result.data as T, status: response.status };
  }

  return { data: payload as T, status: response.status };
}
