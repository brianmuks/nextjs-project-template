"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { appLinks } from "@config/app-links";
import { formatLocation, formatPrice } from "@features/listings/format";
import { ListingCard, useListingBadge } from "@features/listings/components/listing-card";
import { ListingImage } from "@features/listings/components/listing-image";
import { WhatsAppCircle } from "@features/listings/components/whatsapp-circle";
import type { Listing } from "@features/listings/types";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";

function LeadCard({ listing }: { listing: Listing }) {
  const { t } = useAppTranslation();
  const badge = useListingBadge(listing);
  const price = formatPrice(listing);
  const facts = [
    formatLocation(listing),
    listing.bedrooms !== null && t("listing.beds", { count: listing.bedrooms }),
    listing.bathrooms !== null && t("listing.baths", { count: listing.bathrooms }),
  ].filter(Boolean);

  return (
    <Box
      component="article"
      sx={{
        minWidth: 0,
        position: "relative",
        borderRadius: theme.borderRadius.lg,
        overflow: "hidden",
        color: "common.white",
        minHeight: { xs: 400, sm: 460, md: 560 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      <Box sx={{ position: "absolute", inset: 0, "& > div": { height: "100%", aspectRatio: "auto" } }}>
        <ListingImage image={listing.images[0]} placeholderLabel={t("listing.photoComingSoon")} sizes="(max-width: 900px) 100vw, 800px" />
      </Box>
      <Chip
        label={badge.label}
        sx={{
          position: "absolute",
          top: 18,
          left: 18,
          height: 30,
          fontSize: 13,
          bgcolor: badge.accent ? "secondary.main" : "common.white",
          color: badge.accent ? "common.white" : "text.primary",
        }}
      />
      <Stack
        direction="row"
        sx={{
          position: "relative",
          m: 2,
          p: "20px 22px",
          bgcolor: "rgba(23, 25, 28, 0.88)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
          flexWrap: "wrap",
          gap: "14px 24px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Stack spacing={0.5} sx={{ minWidth: 0 }}>
          <Typography component="h3" sx={{ fontFamily: theme.typography.heading, fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>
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
          <Typography sx={{ color: theme.colors.textOnDark, fontSize: 15 }}>{facts.join(" · ")}</Typography>
        </Stack>
        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
          <Typography component="p" sx={{ fontFamily: theme.typography.heading, fontWeight: 800, fontSize: 28 }}>
            {price ?? t("listing.priceOnRequest")}
            {price && listing.pricePeriod === "month" && (
              <Box component="span" sx={{ fontSize: 15, fontWeight: 500, ml: 0.75 }}>
                {t("listing.perMonth")}
              </Box>
            )}
          </Typography>
          <WhatsAppCircle listing={listing} size={48} bright />
        </Stack>
      </Stack>
    </Box>
  );
}

export function FeaturedBento({ listings }: { listings: Listing[] }) {
  const [lead, ...rest] = listings;
  if (!lead) return null;

  return (
    // Phone: one column. Tablet: lead on top, the other two side by side.
    // Desktop: lead on the left, the other two stacked on the right.
    <Box
      sx={{
        display: "grid",
        gap: { xs: 2, sm: 2.5 },
        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 2fr) minmax(0, 1fr)" },
      }}
    >
      <LeadCard listing={lead} />
      {rest.length > 0 && (
        <Box
          sx={{
            display: "grid",
            gap: { xs: 2, sm: 2.5 },
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr" },
            minWidth: 0,
          }}
        >
          {rest.slice(0, 2).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </Box>
      )}
    </Box>
  );
}
