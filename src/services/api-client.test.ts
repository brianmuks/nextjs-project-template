import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { ApiClientError, apiClient } from "./api-client";

function mockFetch(response: Response) {
  return vi.spyOn(globalThis, "fetch").mockResolvedValue(response);
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("apiClient", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("does not send a JSON content-type on requests without a body", async () => {
    const fetchSpy = mockFetch(json({ ok: true }));

    await apiClient("/api/thing");

    const headers = fetchSpy.mock.calls[0][1]?.headers as Headers;
    expect(headers.has("content-type")).toBe(false);
  });

  it("serialises plain objects as JSON", async () => {
    const fetchSpy = mockFetch(json({ ok: true }));

    await apiClient("/api/thing", { method: "POST", body: { a: 1 } });

    const init = fetchSpy.mock.calls[0][1];
    expect(init?.body).toBe('{"a":1}');
    expect((init?.headers as Headers).get("content-type")).toBe(
      "application/json",
    );
  });

  it("sends FormData untouched so the browser sets the boundary", async () => {
    const fetchSpy = mockFetch(json({ ok: true }));
    const form = new FormData();
    form.set("name", "value");

    await apiClient("/api/upload", { method: "POST", body: form });

    const init = fetchSpy.mock.calls[0][1];
    expect(init?.body).toBe(form);
    expect((init?.headers as Headers).has("content-type")).toBe(false);
  });

  it("returns null for 204 responses", async () => {
    mockFetch(new Response(null, { status: 204 }));

    await expect(apiClient("/api/thing")).resolves.toEqual({
      data: null,
      status: 204,
    });
  });

  it("skips schema validation for 204 responses", async () => {
    mockFetch(new Response(null, { status: 204 }));

    await expect(
      apiClient("/api/thing", {
        method: "DELETE",
        schema: z.object({ ok: z.boolean() }),
      }),
    ).resolves.toEqual({ data: null, status: 204 });
  });

  it("sends typed arrays as raw bytes", async () => {
    const fetchSpy = mockFetch(json({ ok: true }));
    const bytes = new Uint8Array([1, 2]);

    await apiClient("/api/upload", { method: "POST", body: bytes });

    const init = fetchSpy.mock.calls[0][1];
    expect(init?.body).toBe(bytes);
    expect((init?.headers as Headers).has("content-type")).toBe(false);
  });

  it("throws ApiClientError with the status on failure", async () => {
    mockFetch(json({ message: "nope" }, 500));

    await expect(apiClient("/api/thing")).rejects.toMatchObject({
      name: "ApiClientError",
      status: 500,
      payload: { message: "nope" },
    });
  });

  it("rejects payloads that don't match the schema", async () => {
    mockFetch(json({ ok: "yes" }));

    await expect(
      apiClient("/api/thing", { schema: z.object({ ok: z.boolean() }) }),
    ).rejects.toBeInstanceOf(ApiClientError);
  });
});
