import "server-only";
import { headers } from "next/headers";
import { LOCALE_HEADER, resolveLocale } from "@constants/locales";

// Reading request headers makes the calling route dynamic. Use it only where
// per-request locale matters; static pages should use DEFAULT_LOCALE.
export async function getRequestLocale() {
  return resolveLocale((await headers()).get(LOCALE_HEADER));
}
