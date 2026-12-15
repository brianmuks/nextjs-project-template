"use client";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useAppTranslation } from "@hooks/use-app-translation";
import { formatLocation, formatPrice } from "../format";
import type { Listing } from "../types";

export function ListingPrice({
  listing,
  size = 22,
}: {
  listing: Listing;
  size?: number;
}) {
  const { t } = useAppTranslation();
  const price = formatPrice(listing);

  return (
    <Typography
      component="p"
      variant="h5"
      sx={{ fontWeight: 800, fontSize: size, m: 0 }}
    >
      {price ?? t("listing.priceOnRequest")}
      {price && listing.pricePeriod === "month" && (
        <Typography
          component="span"
          sx={{ fontSize: 14, fontWeight: 500, color: "text.secondary", ml: 0.75 }}
        >
          {t("listing.perMonth")}
        </Typography>
      )}
    </Typography>
  );
}

export function ListingFacts({ listing }: { listing: Listing }) {
  const { t } = useAppTranslation();
  const facts = [
    formatLocation(listing),
    listing.bedrooms !== null && t("listing.beds", { count: listing.bedrooms }),
    listing.bathrooms !== null &&
      t("listing.baths", { count: listing.bathrooms }),
    listing.bedrooms === null &&
      listing.sizeSqm !== null &&
      t("listing.size", { size: listing.sizeSqm.toLocaleString("en-ZM") }),
  ].filter(Boolean) as string[];

  return (
    <Stack
      direction="row"
      sx={{ flexWrap: "wrap", gap: "6px 16px", color: "text.secondary", fontSize: 14 }}
    >
      {facts.map((fact) => (
        <span key={fact}>{fact}</span>
      ))}
    </Stack>
  );
}
