"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Container } from "@components/ui/container";
import { appLinks } from "@config/app-links";
import { ListingSearchForm } from "@features/listings/components/listing-search-form";
import { useAppTranslation } from "@hooks/use-app-translation";

export function Hero() {
  const { t } = useAppTranslation();

  const popular = [
    { label: t("hero.popularHouses"), href: `${appLinks.properties}?category=house&q=Lusaka` },
    { label: t("hero.popularFlats"), href: `${appLinks.properties}?purpose=rent&category=apartment` },
    { label: t("hero.popularPlots"), href: `${appLinks.properties}?purpose=sale&category=land` },
    { label: t("hero.popularOffices"), href: `${appLinks.properties}?purpose=rent&category=commercial` },
  ];

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        color: "common.white",
        overflow: "hidden",
        // Dark backdrop until the hero photo is supplied; the overlay keeps
        // text readable once it is.
        background:
          "linear-gradient(rgba(10,10,10,0.55), rgba(10,10,10,0.55)), #2B2B2B",
      }}
    >
      <Container
        sx={{
          position: "relative",
          pt: "clamp(56px, 8vw, 112px)",
          pb: "clamp(40px, 6vw, 72px)",
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
        }}
      >
        <Typography variant="overline" component="p" sx={{ color: "common.white" }}>
          {t("hero.eyebrow")}
        </Typography>
        <Typography
          variant="h1"
          sx={{ fontSize: "clamp(36px, 5.2vw, 68px)", lineHeight: 1.05, maxWidth: 760, m: 0 }}
        >
          {t("hero.title")}
        </Typography>
        <Typography sx={{ fontSize: "clamp(16px, 1.6vw, 19px)", color: "#EDEDED", maxWidth: 600 }}>
          {t("hero.description")}
        </Typography>
        <Box sx={{ mt: 2 }}>
          <ListingSearchForm variant="hero" />
        </Box>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, fontSize: 14 }}>
          <Box component="span" sx={{ color: "#EDEDED", py: 1, px: 0.5 }}>
            {t("hero.popular")}
          </Box>
          {popular.map((item) => (
            <Link
              key={item.href}
              component={NextLink}
              href={item.href}
              color="inherit"
              underline="none"
              sx={{
                py: 1,
                px: 1.75,
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: 999,
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
              }}
            >
              {item.label}
            </Link>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
