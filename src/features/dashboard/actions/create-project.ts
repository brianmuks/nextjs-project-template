"use server";

import { z } from "zod";
import { dashboardFormSchema } from "../services/dashboard.schema";

export type CreateProjectState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<"projectName" | "ownerEmail", string[]>>;
      // Echoed back because React resets the form after every action.
      values: { projectName: string; ownerEmail: string };
    }
  | { status: "success"; projectName: string };

// Server actions are public endpoints: always validate input on the server,
// and check the caller's session before doing anything privileged.
export async function createProject(
  _previous: CreateProjectState,
  formData: FormData,
): Promise<CreateProjectState> {
  const values = {
    projectName: String(formData.get("projectName") ?? ""),
    ownerEmail: String(formData.get("ownerEmail") ?? ""),
  };
  const parsed = dashboardFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  // Persist parsed.data here (database call, external API, etc.).
  return { status: "success", projectName: parsed.data.projectName };
}
