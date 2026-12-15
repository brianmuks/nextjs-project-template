import { describe, it, expect, vi } from "vitest";
import { sampleListings } from "./server/sample-listings";
import {
  LISTINGS_PAGE_SIZE,
  parseListingSearch,
  searchListings,
  toSearchQuery,
} from "./search";
import type { Listing } from "./types";

vi.mock("server-only", () => ({}));

describe("parseListingSearch", () => {
  it("parses valid params", () => {
    expect(
      parseListingSearch({
        q: " Kabulonga ",
        purpose: "rent",
        category: "apartment",
        maxPrice: "20000",
        beds: "2",
        page: "2",
      }),
    ).toEqual({
      q: "Kabulonga",
      purpose: "rent",
      category: "apartment",
      maxPrice: 20000,
      beds: 2,
      page: 2,
    });
  });

  it("drops invalid values instead of throwing", () => {
    expect(
      parseListingSearch({
        purpose: "steal",
        category: ["castle"],
        maxPrice: "-5",
        beds: "lots",
        page: "0",
      }),
    ).toEqual({
      q: undefined,
      purpose: undefined,
      category: undefined,
      maxPrice: undefined,
      beds: undefined,
      page: 1,
    });
  });
});

describe("toSearchQuery", () => {
  it("omits empty values and page 1", () => {
    expect(toSearchQuery({ purpose: "sale", q: "", page: 1 })).toBe(
      "?purpose=sale",
    );
    expect(toSearchQuery({})).toBe("");
  });
});

describe("searchListings", () => {
  const search = (params: Record<string, string>) =>
    searchListings(sampleListings, parseListingSearch(params));

  it("filters by purpose and category", () => {
    const { items } = search({ purpose: "rent", category: "apartment" });
    expect(items.length).toBeGreaterThan(0);
    expect(
      items.every((l) => l.purpose === "rent" && l.category === "apartment"),
    ).toBe(true);
  });

  it("matches every search term against title and location, ignoring case", () => {
    const { items } = search({ q: "kitwe HOUSE" });
    expect(items.map((l) => l.slug)).toEqual([
      "three-bedroom-house-parklands-kitwe",
    ]);
  });

  it("applies the kwacha budget and skips listings priced only in dollars", () => {
    const { items } = search({ maxPrice: "20000" });
    expect(items.every((l) => (l.priceZmw ?? Infinity) <= 20000)).toBe(true);
    expect(items.some((l) => l.priceZmw === null)).toBe(false);
  });

  it("filters by minimum bedrooms", () => {
    const { items } = search({ beds: "4" });
    expect(items.every((l) => (l.bedrooms ?? 0) >= 4)).toBe(true);
  });

  it("puts featured listings first", () => {
    const { items } = search({});
    const firstNonFeatured = items.findIndex((l) => !l.featured);
    expect(items.slice(firstNonFeatured).some((l) => l.featured)).toBe(false);
  });

  it("paginates and clamps the page", () => {
    const many: Listing[] = Array.from(
      { length: LISTINGS_PAGE_SIZE + 2 },
      (_, i) => ({ ...sampleListings[0], id: `x${i}`, slug: `x-${i}` }),
    );
    const result = searchListings(many, parseListingSearch({ page: "9" }));
    expect(result.pageCount).toBe(2);
    expect(result.page).toBe(2);
    expect(result.items).toHaveLength(2);
  });
});
