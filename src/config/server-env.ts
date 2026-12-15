import "server-only";
import { z } from "zod";

// Server-only environment: secrets never reach the browser bundle.
const serverEnvSchema = z.object({
  WHATSAPP_PHONE_NUMBER_ID: z.string().optional(),
  WHATSAPP_ACCESS_TOKEN: z.string().optional(),
  WHATSAPP_GRAPH_API_VERSION: z.string().default("v23.0"),
  WHATSAPP_INQUIRY_TEMPLATE: z.string().default("inquiry_received"),
  WHATSAPP_TEMPLATE_LANGUAGE: z.string().default("en"),
});

const emptyToUndefined = (value: string | undefined) =>
  value === "" ? undefined : value;

const parsed = serverEnvSchema.safeParse({
  WHATSAPP_PHONE_NUMBER_ID: emptyToUndefined(
    process.env.WHATSAPP_PHONE_NUMBER_ID,
  ),
  WHATSAPP_ACCESS_TOKEN: emptyToUndefined(process.env.WHATSAPP_ACCESS_TOKEN),
  WHATSAPP_GRAPH_API_VERSION: emptyToUndefined(
    process.env.WHATSAPP_GRAPH_API_VERSION,
  ),
  WHATSAPP_INQUIRY_TEMPLATE: emptyToUndefined(
    process.env.WHATSAPP_INQUIRY_TEMPLATE,
  ),
  WHATSAPP_TEMPLATE_LANGUAGE: emptyToUndefined(
    process.env.WHATSAPP_TEMPLATE_LANGUAGE,
  ),
});

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

export const serverEnv = parsed.data;
