import { describe, it, expect, vi, beforeEach } from "vitest";
import { submitInquiry } from "./submit-inquiry";

vi.mock("server-only", () => ({}));

const sendTemplate = vi.fn().mockResolvedValue({ id: "wamid.1" });
vi.mock("@services/whatsapp", () => ({
  getWhatsAppProvider: () => ({ name: "test", sendTemplate }),
}));

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

const valid = {
  name: "Mwila Banda",
  email: "mwila@example.com",
  whatsapp: "0971234567",
  interest: "buying",
  message: "Interested in this house",
  whatsappOptIn: "on",
  listingSlug: "modern-3-bedroom-house-silverest",
};

describe("submitInquiry", () => {
  beforeEach(() => sendTemplate.mockClear());

  it("saves the inquiry and acknowledges on WhatsApp", async () => {
    const state = await submitInquiry({ status: "idle" }, form(valid));
    expect(state).toEqual({ status: "success", name: "Mwila Banda" });
    expect(sendTemplate).toHaveBeenCalledWith(
      expect.objectContaining({ to: "+260971234567", bodyParams: ["Mwila"] }),
    );
  });

  it("does not message people who did not opt in", async () => {
    const { whatsappOptIn: _, ...noOptIn } = valid;
    await submitInquiry({ status: "idle" }, form(noOptIn));
    expect(sendTemplate).not.toHaveBeenCalled();
  });

  it("returns field errors and echoes values", async () => {
    const state = await submitInquiry(
      { status: "idle" },
      form({ ...valid, whatsapp: "123" }),
    );
    expect(state.status).toBe("error");
    if (state.status === "error") {
      expect(state.fieldErrors.whatsapp).toBeDefined();
      expect(state.values.whatsapp).toBe("123");
    }
  });

  it("still succeeds when the WhatsApp send fails", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    sendTemplate.mockRejectedValueOnce(new Error("Meta down"));
    const state = await submitInquiry({ status: "idle" }, form(valid));
    expect(state.status).toBe("success");
    consoleError.mockRestore();
  });

  it("silently drops bot submissions", async () => {
    const state = await submitInquiry(
      { status: "idle" },
      form({ ...valid, company: "spam inc" }),
    );
    expect(state.status).toBe("success");
    expect(sendTemplate).not.toHaveBeenCalled();
  });
});
