"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { appLinks } from "@config/app-links";
import { ListingImage } from "@features/listings/components/listing-image";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import type { Story } from "../types";

export function StoryCard({
  story,
  variant = "default",
}: {
  story: Story;
  /** "compact" puts a small cover beside the text. */
  variant?: "default" | "compact";
}) {
  const { t } = useAppTranslation();
  const href = appLinks.story(story.slug);

  const compact = variant === "compact";

  return (
    <Stack
      component="article"
      direction={compact ? "row" : "column"}
      spacing={compact ? 2.5 : 1.5}
      sx={compact ? { alignItems: "center" } : undefined}
    >
      <Box sx={{ flex: compact ? "0 0 40%" : undefined, width: compact ? undefined : "100%" }}>
        <ListingImage
          image={story.coverImage ?? undefined}
          placeholderLabel={compact ? "" : t("stories.coverComingSoon")}
          aspectRatio={compact ? "4 / 3" : "16 / 10"}
          rounded={theme.borderRadius.md}
        />
      </Box>
      <Stack spacing={1.25} sx={{ minWidth: 0 }}>
      <Typography variant="body2" color="text.secondary">
        {t("stories.meta", { category: story.category, minutes: story.readingMinutes })}
      </Typography>
      <Typography
        component="h3"
        variant="h5"
        sx={{ fontSize: compact ? 18 : "clamp(21px, 2vw, 28px)", lineHeight: 1.25, m: 0 }}
      >
        <Link component={NextLink} href={href} color="inherit" underline="hover">
          {story.title}
        </Link>
      </Typography>
      {!compact && (
        <Typography sx={{ color: theme.colors.textSubtle, fontSize: 15 }}>
          {story.excerpt}
        </Typography>
      )}
      <Link
        component={NextLink}
        href={href}
        color="secondary"
        underline="hover"
        aria-label={t("stories.readMoreAbout", { title: story.title })}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.75,
          minHeight: 44,
          fontWeight: 700,
          alignSelf: "flex-start",
        }}
      >
        {t("stories.readMore")}
        <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden />
      </Link>
      </Stack>
    </Stack>
  );
}
