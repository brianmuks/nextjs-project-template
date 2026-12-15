import { DEFAULT_LOCALE } from "@constants/locales";

export function formatDate(
  value: string | Date,
  locale: string = DEFAULT_LOCALE,
  options: Intl.DateTimeFormatOptions = {
    dateStyle: "medium",
    timeStyle: "short",
  },
) {
  return new Intl.DateTimeFormat(locale, options).format(new Date(value));
}
