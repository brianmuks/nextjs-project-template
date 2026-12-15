import i18next, { type TFunction } from "i18next";
import { DEFAULT_LOCALE } from "@constants/locales";
import { resources } from "./resources";

// Server components can't use react-i18next, so they get their own i18next
// instance with the same resources. It is created once and only read from.
const instance = i18next.createInstance();

void instance.init({
  resources,
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  initAsync: false,
  interpolation: { escapeValue: false },
});

export function getServerT(): TFunction {
  return instance.getFixedT(DEFAULT_LOCALE);
}
