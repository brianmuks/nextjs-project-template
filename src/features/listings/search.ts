import { z } from "zod";
import {
  listingCategories,
  listingPurposes,
  type Listing,
} from "./types";

export const LISTINGS_PAGE_SIZE = 12;

const optionalEnum = <T extends readonly [string, ...string[]]>(values: T) =>
  z.enum(values).optional().catch(undefined);

const optionalPositiveInt = z.coerce
  .number()
  .int()
  .positive()
  .optional()
  .catch(undefined);

// Parsed from the /properties query string. Bad values are dropped instead of
// failing the page, so an edited or stale link still shows results.
export const listingSearchSchema = z.object({
  q: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((value) => value || undefined)
    .catch(undefined),
  purpose: optionalEnum(listingPurposes),
  category: optionalEnum(listingCategories),
  maxPrice: optionalPositiveInt,
  beds: optionalPositiveInt,
  page: z.coerce.number().int().min(1).default(1).catch(1),
});

export type ListingSearch = z.infer<typeof listingSearchSchema>;

type SearchParams = Record<string, string | string[] | undefined>;

export function parseListingSearch(params: SearchParams): ListingSearch {
  const first = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;

  return listingSearchSchema.parse({
    q: first(params.q),
    purpose: first(params.purpose) || undefined,
    category: first(params.category) || undefined,
    maxPrice: first(params.maxPrice) || undefined,
    beds: first(params.beds) || undefined,
    page: first(params.page) || undefined,
  });
}

/** Builds a query string from a search, leaving out empty values. */
export function toSearchQuery(search: Partial<ListingSearch>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (value === undefined || value === "") continue;
    if (key === "page" && value === 1) continue;
    params.set(key, String(value));
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

function normalise(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "");
}

export function matchesSearch(listing: Listing, search: ListingSearch) {
  if (search.purpose && listing.purpose !== search.purpose) return false;
  if (search.category && listing.category !== search.category) return false;
  if (search.beds && (listing.bedrooms ?? 0) < search.beds) return false;
  if (search.maxPrice) {
    // Only kwacha prices can be compared with the kwacha budget.
    if (listing.priceZmw === null || listing.priceZmw > search.maxPrice) {
      return false;
    }
  }
  if (search.q) {
    const haystack = normalise(
      [listing.title, listing.area, listing.city, listing.summary].join(" "),
    );
    const terms = normalise(search.q).split(/\s+/).filter(Boolean);
    if (!terms.every((term) => haystack.includes(term))) return false;
  }
  return true;
}

export function searchListings(listings: Listing[], search: ListingSearch) {
  const matches = listings
    .filter((listing) => matchesSearch(listing, search))
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        b.publishedAt.localeCompare(a.publishedAt),
    );

  const pageCount = Math.max(1, Math.ceil(matches.length / LISTINGS_PAGE_SIZE));
  const page = Math.min(search.page, pageCount);
  const start = (page - 1) * LISTINGS_PAGE_SIZE;

  return {
    items: matches.slice(start, start + LISTINGS_PAGE_SIZE),
    total: matches.length,
    page,
    pageCount,
  };
}
