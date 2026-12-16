"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import { formatLocation, formatPrice } from "../format";
import type { Listing } from "../types";
import { ListingImage } from "./listing-image";
import { WhatsAppCircle } from "./whatsapp-circle";

/** "For sale" / "To let", or "Land" for plots, as on the design's badges. */
export function useListingBadge(listing: Listing) {
  const { t } = useAppTranslation();
  if (listing.category === "land") return { label: t("category.land"), accent: false };
  return { label: t(`purpose.${listing.purpose}`), accent: listing.purpose === "rent" };
}

export function ListingSummaryLine({ listing }: { listing: Listing }) {
  const { t } = useAppTranslation();
  const price = formatPrice(listing);
  const facts = [
    listing.bedrooms !== null ? t("listing.beds", { count: listing.bedrooms }) : null,
    listing.bathrooms !== null && listing.bedrooms !== null ? t("listing.baths", { count: listing.bathrooms }) : null,
    listing.bedrooms === null ? listing.city : null,
  ].filter(Boolean);

  return (
    <Typography component="p" sx={{ color: "text.secondary", fontSize: 14 }}>
      <Box component="strong" sx={{ color: "text.primary" }}>
        {price ?? t("listing.priceOnRequest")}
      </Box>
      {price && listing.pricePeriod === "month" && ` ${t("listing.perMonth")}`}
      {facts.map((fact) => ` · ${fact}`)}
    </Typography>
  );
}

export function ListingCard({
  listing,
  headingLevel = "h3",
}: {
  listing: Listing;
  headingLevel?: "h2" | "h3";
}) {
  const { t } = useAppTranslation();
  const badge = useListingBadge(listing);

  return (
    <Box
      component="article"
      sx={{
        position: "relative",
        borderRadius: theme.borderRadius.lg,
        bgcolor: "background.paper",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 200ms ease, box-shadow 200ms ease",
        "&:hover": { transform: "translateY(-3px)", boxShadow: theme.shadows.card },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <ListingImage image={listing.images[0]} placeholderLabel={t("listing.photoComingSoon")} aspectRatio="16 / 10" />
        <Chip
          size="small"
          label={badge.label}
          sx={{
            position: "absolute",
            top: 14,
            left: 14,
            height: 28,
            fontSize: 13,
            bgcolor: badge.accent ? "secondary.main" : "common.white",
            color: badge.accent ? "common.white" : "text.primary",
          }}
        />
      </Box>
      <Stack direction="row" sx={{ p: "18px 20px", alignItems: "center", justifyContent: "space-between", gap: 1.5, flex: 1 }}>
        <Stack spacing={0.25} sx={{ minWidth: 0 }}>
          <Typography component={headingLevel} sx={{ m: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>
            {/* The link covers the whole card; the WhatsApp button sits above it. */}
            <Link
              component={NextLink}
              href={appLinks.property(listing.slug)}
              color="inherit"
              underline="none"
              sx={{ "&::after": { content: '""', position: "absolute", inset: 0 } }}
            >
              {listing.title}
            </Link>
          </Typography>
          <Typography component="p" sx={{ fontSize: 13, color: "text.secondary" }}>
            {formatLocation(listing)}
          </Typography>
          <ListingSummaryLine listing={listing} />
        </Stack>
        <WhatsAppCircle listing={listing} />
      </Stack>
    </Box>
  );
}
