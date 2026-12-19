import { describe, expect, it } from "vitest";
import { slugify } from "./slugify";

describe("slugify", () => {
  it("makes a lowercase, hyphenated address from a title", () => {
    expect(slugify("Modern 3-Bedroom House, Ibex Hill")).toBe("modern-3-bedroom-house-ibex-hill");
  });

  it("drops accents and stray punctuation", () => {
    expect(slugify("  Café & Shop — Kabwata!  ")).toBe("cafe-shop-kabwata");
  });

  it("keeps addresses short without a trailing hyphen", () => {
    const slug = slugify(`${"a".repeat(79)} b`);
    expect(slug.length).toBeLessThanOrEqual(80);
    expect(slug.endsWith("-")).toBe(false);
  });
});
