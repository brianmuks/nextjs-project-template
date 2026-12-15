import { z } from "zod";
import { appLinks } from "@config/app-links";
import { apiClient } from "@services/api-client";

export const healthResponseSchema = z.object({
  ok: z.boolean(),
  service: z.string(),
  timestamp: z.iso.datetime(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

export function getHealth() {
  return apiClient<HealthResponse>(appLinks.api.health, {
    schema: healthResponseSchema,
    cache: "no-store",
  });
}
