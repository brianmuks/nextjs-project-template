import { z } from "zod";

// Public (browser-exposed) environment. Each NEXT_PUBLIC_ variable must be read
// as a literal `process.env.NAME` so Next can inline it into the client bundle.
const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Fairworld Properties"),
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
  // Empty means "same origin" (relative API paths).
  NEXT_PUBLIC_API_BASE_URL: z.union([z.literal(""), z.url()]).default(""),
  // International format without "+" or spaces, used for wa.me links.
  NEXT_PUBLIC_WHATSAPP_NUMBER: z
    .string()
    .regex(/^\d{8,15}$/, "Use digits only, e.g. 260211840225")
    .default("260211840225"),
  NEXT_PUBLIC_CONTACT_PHONE: z.string().min(1).default("+260 211 840 225"),
  NEXT_PUBLIC_CONTACT_EMAIL: z.email().default("admin@fairworldproperties.com"),
});

const emptyToUndefined = (value: string | undefined) =>
  value === "" ? undefined : value;

const parsed = publicEnvSchema.safeParse({
  NEXT_PUBLIC_APP_NAME: emptyToUndefined(process.env.NEXT_PUBLIC_APP_NAME),
  NEXT_PUBLIC_APP_URL: emptyToUndefined(process.env.NEXT_PUBLIC_APP_URL),
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_WHATSAPP_NUMBER: emptyToUndefined(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  ),
  NEXT_PUBLIC_CONTACT_PHONE: emptyToUndefined(
    process.env.NEXT_PUBLIC_CONTACT_PHONE,
  ),
  NEXT_PUBLIC_CONTACT_EMAIL: emptyToUndefined(
    process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  ),
});

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

// Production must set a real public URL: it's used for canonical links,
// share previews, robots.txt and the sitemap.
if (
  process.env.NODE_ENV === "production" &&
  !process.env.NEXT_PUBLIC_APP_URL
) {
  throw new Error(
    "NEXT_PUBLIC_APP_URL must be set for production builds (e.g. https://fairworldzambia.com).",
  );
}

export const publicEnv = parsed.data;
