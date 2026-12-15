import { describe, it, expect } from "vitest";
import { formatLocation, formatPrice } from "./format";

describe("formatPrice", () => {
  it("prefers kwacha", () => {
    expect(formatPrice({ priceZmw: 1500000, priceUsd: 60000 })).toBe(
      "K 1,500,000",
    );
  });

  it("falls back to dollars", () => {
    expect(formatPrice({ priceZmw: null, priceUsd: 2500 })).toBe("$2,500");
  });

  it("returns null without a price", () => {
    expect(formatPrice({ priceZmw: null, priceUsd: null })).toBeNull();
  });
});

describe("formatLocation", () => {
  it("joins area and city", () => {
    expect(formatLocation({ area: "Kabulonga", city: "Lusaka" })).toBe(
      "Kabulonga, Lusaka",
    );
  });

  it("does not repeat the city", () => {
    expect(formatLocation({ area: "Kitwe", city: "Kitwe" })).toBe("Kitwe");
  });
});
