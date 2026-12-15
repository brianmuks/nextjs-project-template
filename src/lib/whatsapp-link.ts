import { appConfig } from "@config/app-config";

/** A wa.me link that opens a chat with Fairworld, optionally pre-filled. */
export function whatsAppHref(text?: string) {
  const base = `https://wa.me/${appConfig.contact.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
