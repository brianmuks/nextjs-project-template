import type { NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALE_HEADER, resolveLocale } from "@constants/locales";

// Returns request headers carrying the validated locale, so server components
// can read it with `headers().get(LOCALE_HEADER)`. Unknown cookie values fall
// back to the default locale instead of being echoed.
export function withLocaleRequestHeader(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set(
    LOCALE_HEADER,
    resolveLocale(request.cookies.get(LOCALE_COOKIE)?.value),
  );
  return headers;
}
