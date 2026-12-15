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

export const publicEnv = parsed.data;
