"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { ButtonLink } from "@components/ui/button-link";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";
import type { Listing } from "../types";
import { ListingFacts, ListingPrice } from "./listing-facts";
import { ListingImage } from "./listing-image";

export function ListingCard({
  listing,
  headingLevel = "h3",
}: {
  listing: Listing;
  headingLevel?: "h2" | "h3";
}) {
  const { t } = useAppTranslation();
  const href = appLinks.property(listing.slug);
  const listingUrl = new URL(href, appConfig.url).toString();

  return (
    <Box
      component="article"
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: theme.borderRadius.md,
        overflow: "hidden",
        bgcolor: "background.paper",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 150ms",
        "&:hover": { boxShadow: "0 8px 24px rgba(0,0,0,0.08)" },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <ListingImage
          image={listing.images[0]}
          placeholderLabel={t("listing.photoComingSoon")}
        />
        <Stack direction="row" spacing={0.75} sx={{ position: "absolute", top: 12, left: 12 }}>
          <Chip
            size="small"
            label={t(`purpose.${listing.purpose}`)}
            color={listing.purpose === "rent" ? "secondary" : "primary"}
          />
          {listing.featured && (
            <Chip
              size="small"
              label={t("listing.featured")}
              sx={{ bgcolor: "common.white", color: "text.primary" }}
            />
          )}
        </Stack>
      </Box>
      <Stack spacing={1} sx={{ p: 2.25, flex: 1 }}>
        <ListingPrice listing={listing} />
        <Typography
          component={headingLevel}
          sx={{ m: 0, fontSize: 17, fontWeight: 600, lineHeight: 1.35 }}
        >
          <Link component={NextLink} href={href} color="inherit" underline="hover">
            {listing.title}
          </Link>
        </Typography>
        <ListingFacts listing={listing} />
        <Stack direction="row" spacing={1} sx={{ mt: "auto !important", pt: 1.25 }}>
          <ButtonLink href={href} variant="outlined" sx={{ flex: 1 }}>
            {t("listing.viewDetails")}
          </ButtonLink>
          <ButtonLink
            href={whatsAppHref(
              t("whatsapp.listingMessage", { title: listing.title, url: listingUrl }),
            )}
            external
            color="whatsapp"
            startIcon={<WhatsAppIcon />}
            aria-label={t("whatsapp.askAbout", { title: listing.title })}
          >
            {t("whatsapp.label")}
          </ButtonLink>
        </Stack>
      </Stack>
    </Box>
  );
}
