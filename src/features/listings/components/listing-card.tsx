"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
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
        position: "relative",
        borderRadius: theme.borderRadius.md,
        bgcolor: "background.paper",
        boxShadow: theme.shadows.card,
        p: 1,
        display: "flex",
        flexDirection: "column",
        transition: "transform 200ms ease, box-shadow 200ms ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 2px 4px rgba(18,18,18,0.05), 0 18px 40px rgba(18,18,18,0.10)",
        },
        "&:hover .listing-arrow": { transform: "rotate(45deg)" },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <ListingImage
          image={listing.images[0]}
          placeholderLabel={t("listing.photoComingSoon")}
          rounded
        />
        <Stack direction="row" spacing={0.75} sx={{ position: "absolute", top: 12, left: 12 }}>
          <Chip
            size="small"
            label={t(`purpose.${listing.purpose}`)}
            sx={{
              bgcolor: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(6px)",
              color: listing.purpose === "rent" ? "secondary.main" : "text.primary",
            }}
          />
          {listing.featured && (
            <Chip
              size="small"
              label={t("listing.featured")}
              sx={{ bgcolor: "rgba(18,18,18,0.72)", color: "common.white", backdropFilter: "blur(6px)" }}
            />
          )}
        </Stack>
      </Box>
      <Stack spacing={0.75} sx={{ px: 1.5, pt: 2, pb: 1.5, flex: 1 }}>
        <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between", gap: 1 }}>
          <ListingPrice listing={listing} />
          <ArrowOutwardIcon
            className="listing-arrow"
            aria-hidden
            sx={{ fontSize: 22, mt: 0.5, transition: "transform 200ms ease" }}
          />
        </Stack>
        <Typography
          component={headingLevel}
          sx={{ m: 0, fontSize: 16, fontWeight: 600, lineHeight: 1.35 }}
        >
          {/* The link covers the whole card; the WhatsApp button sits above it. */}
          <Link
            component={NextLink}
            href={href}
            color="inherit"
            underline="none"
            sx={{ "&::after": { content: '""', position: "absolute", inset: 0, borderRadius: "inherit" } }}
          >
            {listing.title}
          </Link>
        </Typography>
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1, pt: 0.5 }}>
          <ListingFacts listing={listing} />
          <IconButton
            component="a"
            href={whatsAppHref(t("whatsapp.listingMessage", { title: listing.title, url: listingUrl }))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("whatsapp.askAbout", { title: listing.title })}
            sx={{
              position: "relative",
              zIndex: 1,
              width: 44,
              height: 44,
              flex: "0 0 auto",
              bgcolor: "whatsapp.main",
              color: "common.white",
              "&:hover": { bgcolor: "whatsapp.dark" },
            }}
          >
            <WhatsAppIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>
    </Box>
  );
}
