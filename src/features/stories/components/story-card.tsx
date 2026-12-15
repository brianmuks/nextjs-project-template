"use client";

import NextLink from "next/link";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { appLinks } from "@config/app-links";
import { ListingImage } from "@features/listings/components/listing-image";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import type { Story } from "../types";

export function StoryCard({ story }: { story: Story }) {
  const { t } = useAppTranslation();
  const href = appLinks.story(story.slug);

  return (
    <Stack component="article" spacing={1.5}>
      <ListingImage
        image={story.coverImage ?? undefined}
        placeholderLabel={t("stories.coverComingSoon")}
        aspectRatio="16 / 10"
        rounded
      />
      <Typography variant="body2" color="text.secondary">
        {t("stories.meta", { category: story.category, minutes: story.readingMinutes })}
      </Typography>
      <Typography
        component="h3"
        variant="h5"
        sx={{ fontSize: 21, lineHeight: 1.25, m: 0 }}
      >
        <Link component={NextLink} href={href} color="inherit" underline="hover">
          {story.title}
        </Link>
      </Typography>
      <Typography sx={{ color: theme.colors.textSubtle, fontSize: 15 }}>
        {story.excerpt}
      </Typography>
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
  );
}
