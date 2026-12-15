import { describe, it, expect } from "vitest";
import { inquirySchema, newsletterSchema } from "./schema";

const valid = {
  name: "Mwila Banda",
  email: "",
  whatsapp: "097 123 4567",
  interest: "renting",
  message: "Looking for a 3-bed in Kabulonga",
  whatsappOptIn: true,
  listingSlug: null,
};

describe("inquirySchema", () => {
  it("normalises the WhatsApp number and empty email", () => {
    const result = inquirySchema.parse(valid);
    expect(result.whatsapp).toBe("+260971234567");
    expect(result.email).toBeNull();
  });

  it("rejects an invalid WhatsApp number", () => {
    const result = inquirySchema.safeParse({ ...valid, whatsapp: "12" });
    expect(result.success).toBe(false);
  });

  it("rejects an unknown interest and a malformed listing slug", () => {
    expect(inquirySchema.safeParse({ ...valid, interest: "x" }).success).toBe(
      false,
    );
    expect(
      inquirySchema.safeParse({ ...valid, listingSlug: "../etc" }).success,
    ).toBe(false);
  });
});

describe("newsletterSchema", () => {
  it("validates email", () => {
    expect(newsletterSchema.safeParse({ email: "a@b.co" }).success).toBe(true);
    expect(newsletterSchema.safeParse({ email: "nope" }).success).toBe(false);
  });
});
