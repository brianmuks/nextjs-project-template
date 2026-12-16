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
import { theme } from "@styles/theme";

export function Hero() {
  const { t } = useAppTranslation();

  const popular = [
    { label: t("hero.popularHouses"), href: `${appLinks.properties}?category=house&q=Lusaka` },
    { label: t("hero.popularFlats"), href: `${appLinks.properties}?purpose=rent&category=apartment` },
    { label: t("hero.popularPlots"), href: `${appLinks.properties}?purpose=sale&category=land` },
    { label: t("hero.popularOffices"), href: `${appLinks.properties}?purpose=rent&category=commercial` },
  ];

  return (
    <Container component="section" sx={{ pt: { xs: 2, md: 3 } }}>
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: { xs: theme.borderRadius.md, md: theme.borderRadius.lg },
          color: "common.white",
          minHeight: { xs: 520, md: 600 },
          display: "flex",
          alignItems: "flex-end",
          // Warm dusk gradient until the hero photo is supplied. A photo goes
          // in as a next/image with `fill` under the same overlay.
          background: `
            radial-gradient(120% 90% at 85% 10%, rgba(217,0,0,0.28), transparent 55%),
            radial-gradient(80% 70% at 10% 100%, rgba(255,186,120,0.22), transparent 60%),
            linear-gradient(160deg, #2A2522 0%, #151312 70%)`,
        }}
      >
        {/* Subtle architectural grid so the empty hero still has texture. */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            opacity: 0.07,
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(180deg, #000 0%, transparent 85%)",
          }}
        />
        <Stack
          spacing={2.5}
          sx={{
            position: "relative",
            width: "100%",
            p: { xs: 3, sm: 5, md: 7 },
          }}
        >
          <Typography
            variant="overline"
            component="p"
            sx={{ color: "rgba(255,255,255,0.75)" }}
          >
            {t("hero.eyebrow")}
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: "clamp(40px, 6.4vw, 88px)",
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              maxWidth: 900,
              m: 0,
            }}
          >
            {t("hero.title")}
          </Typography>
          <Typography
            sx={{ fontSize: "clamp(16px, 1.5vw, 19px)", color: "rgba(255,255,255,0.8)", maxWidth: 560 }}
          >
            {t("hero.description")}
          </Typography>
          <Box sx={{ pt: 2 }}>
            <ListingSearchForm variant="hero" />
          </Box>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, fontSize: 14 }}>
            {popular.map((item) => (
              <Link
                key={item.href}
                component={NextLink}
                href={item.href}
                color="inherit"
                underline="none"
                sx={{
                  py: 0.875,
                  px: 1.75,
                  bgcolor: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: 999,
                  transition: "background-color 150ms",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>
        </Stack>
      </Box>
    </Container>
  );
}
