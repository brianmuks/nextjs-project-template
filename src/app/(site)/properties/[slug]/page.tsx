import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { appLinks } from "@config/app-links";
import { ListingDetail } from "@features/listings/components/listing-detail";
import { formatLocation, formatPrice } from "@features/listings/format";
import {
  getAllListings,
  getListingBySlug,
  getSimilarListings,
} from "@features/listings/server/get-listings";
import { listingStructuredData } from "@features/listings/structured-data";
import { getServerT } from "@lib/i18n/server-t";
import { JsonLd } from "@lib/json-ld";
import { createMetadata } from "@lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

// Pre-render every known listing; new ones render on first request.
export async function generateStaticParams() {
  const listings = await getAllListings();
  return listings.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const listing = await getListingBySlug((await params).slug);
  if (!listing) return {};

  const t = getServerT();
  const price = formatPrice(listing) ?? t("listing.priceOnRequest");
  const purpose = t(`purpose.${listing.purpose}`);

  return createMetadata({
    title: listing.title,
    // Price and place lead, since that's what shows in a WhatsApp preview.
    description: `${purpose} · ${price} · ${formatLocation(listing)}. ${listing.summary}`,
    path: appLinks.property(listing.slug),
  });
}

export default async function PropertyPage({ params }: PageProps) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) notFound();

  const similar = await getSimilarListings(slug, 3);

  return (
    <>
      <JsonLd data={listingStructuredData(listing)} />
      <ListingDetail listing={listing} similar={similar} />
    </>
  );
}
