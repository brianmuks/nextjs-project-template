import type { Listing } from "./types";

const zmw = new Intl.NumberFormat("en-ZM", { maximumFractionDigits: 0 });
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** "K 1,500,000", "$2,500", or null when the listing has no price. */
export function formatPrice(listing: Pick<Listing, "priceZmw" | "priceUsd">) {
  if (listing.priceZmw !== null) {
    return `K ${zmw.format(listing.priceZmw)}`;
  }
  if (listing.priceUsd !== null) {
    return usd.format(listing.priceUsd);
  }
  return null;
}

export function formatLocation(listing: Pick<Listing, "area" | "city">) {
  return listing.area === listing.city
    ? listing.city
    : `${listing.area}, ${listing.city}`;
}
