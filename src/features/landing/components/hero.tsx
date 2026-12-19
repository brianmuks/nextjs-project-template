"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { appLinks } from "@config/app-links";
import { formatPrice } from "@features/listings/format";
import { ListingImage } from "@features/listings/components/listing-image";
import { ListingSearchForm } from "@features/listings/components/listing-search-form";
import type { Listing } from "@features/listings/types";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";

// Collage tiles: a listing photo when there is one, else a tinted panel.
const TILES = [
  { area: { gridColumn: "1 / 4", gridRow: "1 / 3" }, tint: "#E4E0D9" },
  { area: { gridColumn: "4 / 6", gridRow: "1 / 2" }, tint: "#E8E9EB" },
  { area: { gridColumn: "4 / 6", gridRow: "2 / 3" }, tint: theme.colors.accentTint },
];

export function Hero({ featured }: { featured?: Listing }) {
  const { t } = useAppTranslation();
  const photos = featured?.images ?? [];
  const price = featured ? formatPrice(featured) : null;

  return (
    <Box
      component="section"
      sx={{
        maxWidth: theme.layout.maxWidth,
        mx: "auto",
        px: theme.layout.gutter,
        pt: "clamp(28px, 4vw, 56px)",
        display: "flex",
        flexWrap: "wrap",
        gap: "clamp(28px, 4vw, 56px)",
        alignItems: "center",
      }}
    >
      <Stack spacing={2.75} sx={{ flex: "1 1 520px", minWidth: 0 }}>
        <Box
          component="p"
          sx={{
            m: 0,
            alignSelf: "flex-start",
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            px: 1.75,
            py: 1,
            borderRadius: 999,
            bgcolor: theme.colors.accentTint,
            color: theme.colors.accentDark,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: theme.colors.brandRed }} />
          {t("hero.eyebrow")}
        </Box>
        <Typography
          variant="h1"
          sx={{ m: 0, fontSize: "clamp(44px, 6.2vw, 92px)", lineHeight: 0.95, letterSpacing: "-0.04em" }}
        >
          {t("hero.title")}
          <Box component="span" sx={{ color: "secondary.main" }}>
            {t("hero.titleAccent")}
          </Box>
        </Typography>
        <Typography sx={{ fontSize: "clamp(16px, 1.5vw, 19px)", color: "text.secondary", maxWidth: 520 }}>
          {t("hero.description")}
        </Typography>
        <Box sx={{ pt: 0.75 }}>
          <ListingSearchForm variant="hero" />
        </Box>
        <Stack
          direction="row"
          sx={{ flexWrap: "wrap", gap: "10px 24px", fontSize: 14, color: theme.colors.textSubtle }}
        >
          {[
            { Icon: WhatsAppIcon, color: theme.colors.whatsapp, text: t("hero.factWhatsApp") },
            { Icon: PlaceOutlinedIcon, color: theme.colors.text, text: t("hero.factOffices") },
            { Icon: CheckIcon, color: theme.colors.text, text: t("hero.factExperience") },
          ].map(({ Icon, color, text }) => (
            <Box key={text} component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}>
              <Icon sx={{ fontSize: 18, color }} aria-hidden />
              {text}
            </Box>
          ))}
        </Stack>
      </Stack>

      <Box sx={{ flex: "1 1 440px", minWidth: 0, position: "relative", pb: 3.5 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gridTemplateRows: "repeat(2, minmax(0, 1fr))",
            gap: 1.5,
            height: { xs: 340, sm: "clamp(400px, 42vw, 600px)" },
          }}
        >
          {TILES.map((tile, index) => (
            <Box
              key={tile.tint}
              aria-hidden={!photos[index]}
              sx={{
                ...tile.area,
                position: "relative",
                borderRadius: theme.borderRadius.lg,
                overflow: "hidden",
                bgcolor: tile.tint,
                "& > div": { height: "100%", aspectRatio: "auto", bgcolor: "transparent" },
              }}
            >
              {photos[index] && (
                <ListingImage image={photos[index]} placeholderLabel="" sizes="(max-width: 900px) 100vw, 600px" priority={index === 0} />
              )}
            </Box>
          ))}
        </Box>
        {featured && (
          <Stack
            direction="row"
            spacing={1.75}
            sx={{
              position: "absolute",
              left: 16,
              right: 16,
              bottom: 0,
              maxWidth: 340,
              bgcolor: "background.paper",
              borderRadius: "20px",
              p: "14px 14px 14px 16px",
              alignItems: "center",
              boxShadow: "0 18px 40px rgba(23,25,28,0.16)",
            }}
          >
            <Stack spacing={0.25} sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                component="span"
                sx={{ fontSize: 12, fontWeight: 700, color: "secondary.main", textTransform: "uppercase", letterSpacing: "0.08em" }}
              >
                {t("listing.featured")}
              </Typography>
              <Typography component="span" noWrap sx={{ fontWeight: 700, fontSize: 15 }}>
                {featured.title}
              </Typography>
              <Typography component="span" sx={{ fontSize: 14, color: "text.secondary" }}>
                {[price, t(`purpose.${featured.purpose}`).toLowerCase()].filter(Boolean).join(" · ")}
              </Typography>
            </Stack>
            <IconButton
              component={NextLink}
              href={appLinks.property(featured.slug)}
              aria-label={t("hero.viewFeatured", { title: featured.title })}
              sx={{
                width: 44,
                height: 44,
                bgcolor: "primary.main",
                color: "common.white",
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              <NorthEastIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Stack>
        )}
      </Box>
    </Box>
  );
}
