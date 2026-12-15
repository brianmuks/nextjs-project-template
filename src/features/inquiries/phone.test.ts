import { describe, it, expect } from "vitest";
import { normaliseWhatsAppNumber } from "./phone";

describe("normaliseWhatsAppNumber", () => {
  it.each([
    ["97 123 4567", "+260971234567"],
    ["0971234567", "+260971234567"],
    ["0761 234 567", "+260761234567"],
    ["+260 97 123 4567", "+260971234567"],
    ["00260971234567", "+260971234567"],
    ["260971234567", "+260971234567"],
    ["+44 7700 900123", "+447700900123"],
  ])("normalises %s", (input, expected) => {
    expect(normaliseWhatsAppNumber(input)).toBe(expected);
  });

  it.each(["", "12345", "0211840225", "+260 21 184 0225", "abc", "+0123456789"])(
    "rejects %s",
    (input) => {
      expect(normaliseWhatsAppNumber(input)).toBeNull();
    },
  );
});
