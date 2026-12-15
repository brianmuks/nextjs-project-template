import { describe, expect, it } from "vitest";
import { createProject } from "./create-project";

function formData(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("createProject", () => {
  it("returns field errors for invalid input", async () => {
    const result = await createProject(
      { status: "idle" },
      formData({ projectName: "", ownerEmail: "nope" }),
    );

    expect(result.status).toBe("error");
    if (result.status === "error") {
      expect(result.fieldErrors.projectName).toBeDefined();
      expect(result.fieldErrors.ownerEmail).toBeDefined();
      expect(result.values).toEqual({ projectName: "", ownerEmail: "nope" });
    }
  });

  it("succeeds for valid input", async () => {
    await expect(
      createProject(
        { status: "idle" },
        formData({ projectName: "Fairworld", ownerEmail: "owner@example.com" }),
      ),
    ).resolves.toEqual({ status: "success", projectName: "Fairworld" });
  });
});
