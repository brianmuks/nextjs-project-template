"use server";

import { z } from "zod";
import { serverEnv } from "@config/server-env";
import { getWhatsAppProvider } from "@services/whatsapp";
import { inquirySchema } from "../schema";
import { getInquiryStore } from "../server/inquiry-store";

type Field = "name" | "email" | "whatsapp" | "interest" | "message";

export type InquiryFormValues = Record<Field, string> & {
  whatsappOptIn: boolean;
};

export type InquiryFormState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<Field, string[]>>;
      // Echoed back because React resets the form after every action.
      values: InquiryFormValues;
    }
  | { status: "success"; name: string };

// Server actions are public endpoints: validate everything on the server.
export async function submitInquiry(
  _previous: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  // Honeypot: real people never see or fill this field.
  if (String(formData.get("company") ?? "") !== "") {
    return { status: "success", name: "" };
  }

  const values: InquiryFormValues = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    whatsapp: String(formData.get("whatsapp") ?? ""),
    interest: String(formData.get("interest") ?? ""),
    message: String(formData.get("message") ?? ""),
    whatsappOptIn: formData.get("whatsappOptIn") === "on",
  };
  const listingSlug = String(formData.get("listingSlug") ?? "") || null;

  const parsed = inquirySchema.safeParse({ ...values, listingSlug });
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return { status: "error", fieldErrors, values };
  }

  const inquiry = await getInquiryStore().saveInquiry(parsed.data);

  // Acknowledge on WhatsApp. A failed send must not lose the inquiry, which
  // is already saved and will show in the inbox.
  if (inquiry.whatsappOptIn) {
    try {
      await getWhatsAppProvider().sendTemplate({
        to: inquiry.whatsapp,
        template: serverEnv.WHATSAPP_INQUIRY_TEMPLATE,
        language: serverEnv.WHATSAPP_TEMPLATE_LANGUAGE,
        bodyParams: [inquiry.name.split(" ")[0]],
      });
    } catch (error) {
      console.error(`[inquiry ${inquiry.id}] WhatsApp acknowledgement failed`, error);
    }
  }

  return { status: "success", name: inquiry.name };
}
