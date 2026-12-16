"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LandscapeOutlinedIcon from "@mui/icons-material/LandscapeOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { Container } from "@components/ui/container";
import { SectionHeading } from "@components/ui/section-heading";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";

// Bento layout: houses lead as the large dark tile.
const CATEGORIES = [
  { key: "house", Icon: HomeOutlinedIcon, dark: true, area: "a" },
  { key: "apartment", Icon: ApartmentOutlinedIcon, dark: false, area: "b" },
  { key: "commercial", Icon: StorefrontOutlinedIcon, dark: false, area: "c" },
  { key: "land", Icon: LandscapeOutlinedIcon, dark: false, area: "d" },
] as const;

export function Categories() {
  const { t } = useAppTranslation();

  return (
    <Container component="section" sx={{ pt: "clamp(64px, 8vw, 112px)" }}>
      <SectionHeading eyebrow={t("categories.eyebrow")} title={t("categories.title")} />
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.3fr 1fr 1fr" },
          gridTemplateAreas: {
            xs: '"a" "b" "c" "d"',
            sm: '"a a" "b c" "d d"',
            md: '"a b c" "a d d"',
          },
        }}
      >
        {CATEGORIES.map(({ key, Icon, dark, area }) => (
          <Link
            key={key}
            component={NextLink}
            href={`${appLinks.properties}?category=${key}`}
            underline="none"
            sx={{
              gridArea: area,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 4,
              minHeight: { xs: 180, md: dark ? 392 : 188 },
              p: 3,
              borderRadius: theme.borderRadius.md,
              bgcolor: dark ? "primary.main" : "background.paper",
              color: dark ? "common.white" : "text.primary",
              boxShadow: dark ? "none" : theme.shadows.card,
              overflow: "hidden",
              transition: "transform 200ms ease",
              "&:hover": { transform: "translateY(-3px)" },
              "&:hover .cat-arrow": { transform: "rotate(45deg)" },
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: "16px",
                  display: "grid",
                  placeItems: "center",
                  bgcolor: dark ? "rgba(255,255,255,0.1)" : theme.colors.surfaceMuted,
                }}
              >
                <Icon aria-hidden />
              </Box>
              <ArrowOutwardIcon className="cat-arrow" aria-hidden sx={{ transition: "transform 200ms ease" }} />
            </Box>
            <Box>
              <Typography
                component="span"
                sx={{
                  display: "block",
                  fontFamily: theme.typography.heading,
                  fontWeight: 700,
                  fontSize: dark ? "clamp(24px, 2.4vw, 32px)" : 20,
                  lineHeight: 1.15,
                  mb: 0.75,
                }}
              >
                {t(`categories.${key}Title`)}
              </Typography>
              <Typography
                component="span"
                sx={{ fontSize: 14, color: dark ? "rgba(255,255,255,0.7)" : "text.secondary" }}
              >
                {t(`categories.${key}Text`)}
              </Typography>
            </Box>
          </Link>
        ))}
      </Box>
    </Container>
  );
}
