import { z } from "zod";

// Public (browser-exposed) environment. Each NEXT_PUBLIC_ variable must be read
// as a literal `process.env.NAME` so Next can inline it into the client bundle.
const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Next.js Project Template"),
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
  // Empty means "same origin" (relative API paths).
  NEXT_PUBLIC_API_BASE_URL: z.union([z.literal(""), z.url()]).default(""),
});

const emptyToUndefined = (value: string | undefined) =>
  value === "" ? undefined : value;

const parsed = publicEnvSchema.safeParse({
  NEXT_PUBLIC_APP_NAME: emptyToUndefined(process.env.NEXT_PUBLIC_APP_NAME),
  NEXT_PUBLIC_APP_URL: emptyToUndefined(process.env.NEXT_PUBLIC_APP_URL),
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

// Production must set a real public URL: it's used for canonical links,
// robots.txt and the sitemap.
if (
  process.env.NODE_ENV === "production" &&
  !process.env.NEXT_PUBLIC_APP_URL
) {
  throw new Error(
    "NEXT_PUBLIC_APP_URL must be set for production builds (e.g. https://app.example.com).",
  );
}

export const publicEnv = parsed.data;
