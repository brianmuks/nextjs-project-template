"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { ButtonLink } from "@components/ui/button-link";
import { Container } from "@components/ui/container";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import { InquiryForm } from "@features/inquiries/components/inquiry-form";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";
import { formatLocation } from "../format";
import type { Listing } from "../types";
import { ListingFacts, ListingPrice } from "./listing-facts";
import { ListingGrid } from "./listing-grid";
import { ListingImage } from "./listing-image";
import { ShareLink } from "./share-link";

type ListingDetailProps = {
  listing: Listing;
  similar: Listing[];
};

export function ListingDetail({ listing, similar }: ListingDetailProps) {
  const { t } = useAppTranslation();
  const url = new URL(appLinks.property(listing.slug), appConfig.url).toString();
  const [cover, ...gallery] = listing.images;

  const details = [
    [t("listing.type"), t(`category.${listing.category}`)],
    [t("listing.location"), formatLocation(listing)],
    listing.bedrooms !== null && [t("search.beds"), String(listing.bedrooms)],
    listing.sizeSqm !== null && [
      t("listing.sizeLabel"),
      t("listing.size", { size: listing.sizeSqm.toLocaleString("en-ZM") }),
    ],
    [t("listing.reference"), listing.id],
  ].filter(Boolean) as [string, string][];

  return (
    <>
      <Container sx={{ pt: 3 }}>
        <Link
          component={NextLink}
          href={appLinks.properties}
          color="text.primary"
          underline="hover"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, minHeight: 44, fontWeight: 600 }}
        >
          <ArrowBackIcon sx={{ fontSize: 18 }} aria-hidden />
          {t("listing.backToResults")}
        </Link>
      </Container>

      <Container sx={{ pt: 2 }}>
        <ListingImage
          image={cover}
          placeholderLabel={t("listing.photoComingSoon")}
          aspectRatio="16 / 9"
          sizes="(max-width: 1240px) 100vw, 1160px"
          priority
          rounded={theme.borderRadius.lg}
        />
        {gallery.length > 0 && (
          <Box
            sx={{
              mt: 1.5,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: 1.5,
            }}
          >
            {gallery.map((image) => (
              <ListingImage
                key={image.url}
                image={image}
                placeholderLabel=""
                sizes="200px"
                rounded
              />
            ))}
          </Box>
        )}
      </Container>

      <Container
        sx={{
          pt: 4,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) 400px" },
          gap: { xs: 4, md: 6 },
          alignItems: "start",
        }}
      >
        <Stack spacing={3}>
          <Stack spacing={1.5}>
            <Stack direction="row" spacing={0.75}>
              <Chip
                size="small"
                label={t(`purpose.${listing.purpose}`)}
                color={listing.purpose === "rent" ? "secondary" : "primary"}
              />
              <Chip size="small" variant="outlined" label={t(`category.${listing.category}`)} />
            </Stack>
            <Typography variant="h1" sx={{ fontSize: "clamp(28px, 3.4vw, 42px)", lineHeight: 1.1 }}>
              {listing.title}
            </Typography>
            <ListingPrice listing={listing} size={28} />
            <ListingFacts listing={listing} />
            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, pt: 1 }}>
              <ButtonLink
                href={whatsAppHref(t("whatsapp.listingMessage", { title: listing.title, url }))}
                external
                color="whatsapp"
                startIcon={<WhatsAppIcon />}
              >
                {t("whatsapp.chat")}
              </ButtonLink>
              <ShareLink url={url} title={listing.title} />
            </Stack>
          </Stack>

          <Stack spacing={1.5} component="section">
            <Typography variant="h2" sx={{ fontSize: 24 }}>
              {t("listing.overview")}
            </Typography>
            <Typography sx={{ color: theme.colors.textMuted, whiteSpace: "pre-line" }}>
              {listing.description}
            </Typography>
          </Stack>

          {listing.features.length > 0 && (
            <Stack spacing={1.5} component="section">
              <Typography variant="h2" sx={{ fontSize: 24 }}>
                {t("listing.features")}
              </Typography>
              <Box
                component="ul"
                sx={{
                  m: 0,
                  pl: 2.5,
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                  gap: 1,
                  color: theme.colors.textMuted,
                }}
              >
                {listing.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </Box>
            </Stack>
          )}

          <Stack spacing={1.5} component="section">
            <Typography variant="h2" sx={{ fontSize: 24 }}>
              {t("listing.details")}
            </Typography>
            <Box
              component="dl"
              sx={{
                m: 0,
                display: "grid",
                gridTemplateColumns: "max-content 1fr",
                gap: "8px 24px",
                "& dt": { color: "text.secondary" },
                "& dd": { m: 0, fontWeight: 600 },
              }}
            >
              {details.map(([label, value]) => (
                <Box key={label} sx={{ display: "contents" }}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </Box>
              ))}
            </Box>
          </Stack>
        </Stack>

        <Box
          component="aside"
          id="inquire"
          sx={{
            position: { md: "sticky" },
            top: { md: 96 },
            bgcolor: "primary.main",
            color: "common.white",
            borderRadius: theme.borderRadius.xl,
            p: 2.5,
          }}
        >
          <Typography variant="h2" sx={{ fontSize: 26, mb: 1, px: 0.5 }}>
            {t("listing.interested")}
          </Typography>
          <Typography sx={{ color: theme.colors.textOnDark, mb: 2, fontSize: 15 }}>
            {t("listing.interestedDescription")}
          </Typography>
          <InquiryForm
            listingSlug={listing.slug}
            defaultInterest={listing.purpose === "rent" ? "renting" : "buying"}
          />
        </Box>
      </Container>

      {/* Phones and tablets: keep the price and the two ways to get in touch in reach. */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          position: "sticky",
          bottom: 0,
          zIndex: "appBar",
          mt: 4,
          px: theme.layout.gutter,
          py: 1.25,
          gap: 1,
          alignItems: "center",
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          borderTop: 1,
          borderColor: "divider",
          pb: "calc(10px + env(safe-area-inset-bottom))",
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0, whiteSpace: "nowrap", "& span": { fontSize: 12, ml: 0.25 } }}>
          <ListingPrice listing={listing} size={17} />
        </Box>
        <ButtonLink href="#inquire" variant="outlined" sx={{ px: 2 }}>
          {t("listing.enquire")}
        </ButtonLink>
        <ButtonLink
          href={whatsAppHref(t("whatsapp.listingMessage", { title: listing.title, url }))}
          external
          color="whatsapp"
          startIcon={<WhatsAppIcon />}
          sx={{ px: 2 }}
        >
          {t("whatsapp.label")}
        </ButtonLink>
      </Box>

      {similar.length > 0 && (
        <Container component="section" sx={{ py: "clamp(48px, 6vw, 80px)" }}>
          <Typography variant="h2" sx={{ fontSize: "clamp(24px, 2.6vw, 32px)", mb: 3 }}>
            {t("listing.similar")}
          </Typography>
          <ListingGrid listings={similar} />
        </Container>
      )}
    </>
  );
}
