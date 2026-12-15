"use server";

import { z } from "zod";
import { dashboardFormSchema } from "../services/dashboard.schema";

export type CreateProjectState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<"projectName" | "ownerEmail", string[]>>;
    }
  | { status: "success"; projectName: string };

// Server actions are public endpoints: always validate input on the server,
// and check the caller's session before doing anything privileged.
export async function createProject(
  _previous: CreateProjectState,
  formData: FormData,
): Promise<CreateProjectState> {
  const parsed = dashboardFormSchema.safeParse({
    projectName: formData.get("projectName"),
    ownerEmail: formData.get("ownerEmail"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // Persist parsed.data here (database call, external API, etc.).
  return { status: "success", projectName: parsed.data.projectName };
}
