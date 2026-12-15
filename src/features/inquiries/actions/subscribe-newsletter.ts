"use server";

import { newsletterSchema } from "../schema";
import { getInquiryStore } from "../server/inquiry-store";

export type NewsletterFormState =
  | { status: "idle" }
  | { status: "error"; error: string; email: string }
  | { status: "success" };

export async function subscribeNewsletter(
  _previous: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  if (String(formData.get("company") ?? "") !== "") {
    return { status: "success" };
  }

  const email = String(formData.get("email") ?? "").trim();
  const parsed = newsletterSchema.safeParse({ email });
  if (!parsed.success) {
    return {
      status: "error",
      error: parsed.error.issues[0]?.message ?? "Enter a valid email address",
      email,
    };
  }

  // Same response whether or not the address was already on the list, so the
  // form can't be used to check who is subscribed.
  await getInquiryStore().addSubscriber(parsed.data.email);
  return { status: "success" };
}
