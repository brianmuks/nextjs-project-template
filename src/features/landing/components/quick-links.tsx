"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LandscapeOutlinedIcon from "@mui/icons-material/LandscapeOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";

const LINKS = [
  { key: "house", Icon: HomeOutlinedIcon },
  { key: "apartment", Icon: ApartmentOutlinedIcon },
  { key: "land", Icon: LandscapeOutlinedIcon },
  { key: "commercial", Icon: StorefrontOutlinedIcon },
] as const;

export function QuickLinks() {
  const { t } = useAppTranslation();

  return (
    <Box
      component="nav"
      aria-label={t("quickLinks.label")}
      sx={{
        maxWidth: theme.layout.maxWidth,
        mx: "auto",
        px: theme.layout.gutter,
        pt: 3.5,
        display: "flex",
        gap: 1.25,
        overflowX: "auto",
        scrollbarWidth: "none",
      }}
    >
      {LINKS.map(({ key, Icon }) => (
        <Link
          key={key}
          component={NextLink}
          href={`${appLinks.properties}?category=${key}`}
          underline="none"
          color="text.primary"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1.25,
            px: 2.25,
            py: 1.5,
            bgcolor: "background.paper",
            border: 1,
            borderColor: "divider",
            borderRadius: 999,
            fontWeight: 600,
            fontSize: 15,
            whiteSpace: "nowrap",
            transition: "border-color 150ms",
            "&:hover": { borderColor: "text.primary" },
          }}
        >
          <Icon sx={{ fontSize: 19 }} aria-hidden />
          {t(`quickLinks.${key}`)}
        </Link>
      ))}
    </Box>
  );
}
