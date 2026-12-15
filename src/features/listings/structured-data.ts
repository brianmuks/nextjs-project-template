import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import type { Listing } from "./types";

export function listingStructuredData(listing: Listing) {
  const url = new URL(appLinks.property(listing.slug), appConfig.url).toString();
  const price = listing.priceZmw ?? listing.priceUsd;

  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: listing.title,
    description: listing.summary,
    url,
    datePosted: listing.publishedAt,
    image: listing.images.map((image) => image.url),
    ...(price !== null && {
      offers: {
        "@type": "Offer",
        price,
        priceCurrency: listing.priceZmw !== null ? "ZMW" : "USD",
        businessFunction:
          listing.purpose === "rent"
            ? "http://purl.org/goodrelations/v1#LeaseOut"
            : "http://purl.org/goodrelations/v1#Sell",
        availability: "https://schema.org/InStock",
      },
    }),
    contentLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: listing.area,
        addressRegion: listing.city,
        addressCountry: "ZM",
      },
    },
  };
}
