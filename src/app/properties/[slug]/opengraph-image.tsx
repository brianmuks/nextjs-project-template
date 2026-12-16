import { formatLocation, formatPrice } from "@features/listings/format";
import { getListingBySlug } from "@features/listings/server/get-listings";
import { getServerT } from "@lib/i18n/server-t";
import { ogCard, ogSize } from "@lib/og-card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Fairworld property listing";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const t = getServerT();
  const listing = await getListingBySlug((await params).slug);

  if (!listing) {
    return ogCard({ eyebrow: t("appName"), title: `${t("hero.title")}${t("hero.titleAccent")}` });
  }

  const price = formatPrice(listing) ?? t("listing.priceOnRequest");
  const period = listing.pricePeriod === "month" ? ` ${t("listing.perMonth")}` : "";

  return ogCard({
    eyebrow: t(`purpose.${listing.purpose}`),
    title: listing.title,
    lines: [`${price}${period}`, formatLocation(listing)],
    photoUrl: listing.images[0]?.url,
  });
}
