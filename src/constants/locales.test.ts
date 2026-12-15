import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, resolveLocale } from "./locales";

describe("resolveLocale", () => {
  it("keeps supported locales", () => {
    expect(resolveLocale("en")).toBe("en");
  });

  it("falls back to the default for unknown or missing values", () => {
    expect(resolveLocale("xx")).toBe(DEFAULT_LOCALE);
    expect(resolveLocale("en\r\nSet-Cookie: a=b")).toBe(DEFAULT_LOCALE);
    expect(resolveLocale(undefined)).toBe(DEFAULT_LOCALE);
  });
});
