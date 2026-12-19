import { z } from "zod";
import { normaliseWhatsAppNumber } from "./phone";

export const inquiryInterests = [
  "buying",
  "renting",
  "selling",
  "valuation",
] as const;

const whatsAppNumber = z
  .string()
  .trim()
  .min(1, "Enter your WhatsApp number")
  .transform((value, ctx) => {
    const normalised = normaliseWhatsAppNumber(value);
    if (!normalised) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid WhatsApp number, e.g. 097 123 4567",
      });
      return z.NEVER;
    }
    return normalised;
  });

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z
    .union([z.literal(""), z.email("Enter a valid email address")])
    .transform((value) => value || null),
  whatsapp: whatsAppNumber,
  interest: z.enum(inquiryInterests, "Choose what you are interested in"),
  message: z.string().trim().max(2000, "Keep your message under 2,000 characters"),
  // Consent to be contacted on WhatsApp. Required by Meta for business messages.
  whatsappOptIn: z.boolean(),
  listingSlug: z
    .string()
    .regex(/^[a-z0-9-]{1,120}$/)
    .nullable(),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address").max(254),
});
export type InquiryInterest = (typeof inquiryInterests)[number];
