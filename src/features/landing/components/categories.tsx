"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LandscapeOutlinedIcon from "@mui/icons-material/LandscapeOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { Container } from "@components/ui/container";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";

const CATEGORIES = [
  { key: "house", Icon: HomeOutlinedIcon },
  { key: "apartment", Icon: ApartmentOutlinedIcon },
  { key: "commercial", Icon: StorefrontOutlinedIcon },
  { key: "land", Icon: LandscapeOutlinedIcon },
] as const;

export function Categories() {
  const { t } = useAppTranslation();

  return (
    <Container component="section" sx={{ pt: "clamp(48px, 6vw, 72px)" }}>
      <Typography variant="h2" sx={{ fontSize: "clamp(22px, 2.4vw, 28px)", mb: 2.5 }}>
        {t("categories.title")}
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
          gap: 2,
        }}
      >
        {CATEGORIES.map(({ key, Icon }) => (
          <Link
            key={key}
            component={NextLink}
            href={`${appLinks.properties}?category=${key}`}
            underline="none"
            color="text.primary"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.25,
              p: 2.75,
              bgcolor: theme.colors.surfaceMuted,
              borderRadius: theme.borderRadius.md,
              transition: "background-color 150ms",
              "&:hover": { bgcolor: theme.colors.imagePlaceholder },
            }}
          >
            <Icon sx={{ fontSize: 28 }} aria-hidden />
            <Box component="span" sx={{ fontWeight: 700, fontSize: 18 }}>
              {t(`categories.${key}Title`)}
            </Box>
            <Box component="span" sx={{ color: "text.secondary", fontSize: 14 }}>
              {t(`categories.${key}Text`)}
            </Box>
          </Link>
        ))}
      </Box>
    </Container>
  );
}
