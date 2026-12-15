import "server-only";
import { cache } from "react";
import { searchListings, type ListingSearch } from "../search";
import { getListingsSource } from "./listings-source";

// cache() dedupes calls within one request (e.g. generateMetadata + page).
const loadListings = cache(() => getListingsSource().list());

export async function getAllListings() {
  return loadListings();
}

export async function findListings(search: ListingSearch) {
  return searchListings(await loadListings(), search);
}

export async function getFeaturedListings(limit = 3) {
  const listings = await loadListings();
  const featured = listings.filter((listing) => listing.featured);
  return (featured.length ? featured : listings).slice(0, limit);
}

export async function getListingBySlug(slug: string) {
  const listings = await loadListings();
  return listings.find((listing) => listing.slug === slug) ?? null;
}

export async function getSimilarListings(slug: string, limit = 3) {
  const listings = await loadListings();
  const current = listings.find((listing) => listing.slug === slug);
  if (!current) return [];
  return listings
    .filter(
      (listing) =>
        listing.slug !== slug &&
        (listing.category === current.category ||
          listing.city === current.city),
    )
    .slice(0, limit);
}
