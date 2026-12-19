import type { Metadata } from "next";
import { appLinks } from "@config/app-links";
import { ListingResults } from "@features/listings/components/listing-results";
import { parseListingSearch, toSearchQuery } from "@features/listings/search";
import { findListings } from "@features/listings/server/get-listings";
import { getServerT } from "@lib/i18n/server-t";
import { createMetadata } from "@lib/seo";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const t = getServerT();
  const search = parseListingSearch(await searchParams);
  const hasFilters = toSearchQuery({ ...search, page: 1 }) !== "";

  return {
    ...createMetadata({
      title: t("seo.propertiesTitle"),
      description: t("seo.propertiesDescription"),
      path: appLinks.properties,
    }),
    // Filtered and paged variants are near-duplicates; index the main list.
    ...(hasFilters || search.page > 1 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function PropertiesPage({ searchParams }: PageProps) {
  const search = parseListingSearch(await searchParams);
  const results = await findListings(search);

  return <ListingResults search={search} {...results} />;
}
