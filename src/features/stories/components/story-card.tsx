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

function StoryMeta({ story, size = 13 }: { story: Story; size?: number }) {
  const { t } = useAppTranslation();
  return (
    <Typography
      component="p"
      sx={{
        fontSize: size,
        fontWeight: 600,
        color: "secondary.main",
        textTransform: "uppercase",
        letterSpacing: "0.08em",
      }}
    >
      {t("stories.meta", { category: story.category, minutes: story.readingMinutes })}
    </Typography>
  );
}

export function StoryCard({
  story,
  variant = "default",
}: {
  story: Story;
  /** "compact": a small cover beside the title, for lists. */
  variant?: "default" | "compact";
}) {
  const { t } = useAppTranslation();
  const href = appLinks.story(story.slug);

  if (variant === "compact") {
    return (
      <Stack component="article" direction="row" spacing={2.25} sx={{ py: 2 }}>
        <Box sx={{ flex: "0 0 132px" }}>
          <ListingImage image={story.coverImage ?? undefined} placeholderLabel="" aspectRatio="132 / 112" rounded={theme.borderRadius.sm} sizes="132px" />
        </Box>
        <Stack spacing={0.75} sx={{ minWidth: 0 }}>
          <StoryMeta story={story} size={12} />
          <Typography component="h3" sx={{ m: 0, fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>
            <Link component={NextLink} href={href} color="inherit" underline="hover">
              {story.title}
            </Link>
          </Typography>
          <Link
            component={NextLink}
            href={href}
            color="text.primary"
            aria-label={t("stories.readMoreAbout", { title: story.title })}
            sx={{ fontWeight: 600, fontSize: 14, alignSelf: "flex-start" }}
          >
            {t("stories.readMore")}
          </Link>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack component="article" spacing={2}>
      <ListingImage
        image={story.coverImage ?? undefined}
        placeholderLabel={t("stories.coverComingSoon")}
        aspectRatio="16 / 9"
        rounded={theme.borderRadius.md}
      />
      <StoryMeta story={story} />
      <Typography
        component="h3"
        sx={{
          m: 0,
          fontFamily: theme.typography.heading,
          fontSize: "clamp(24px, 2.4vw, 32px)",
          fontWeight: 700,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
        }}
      >
        <Link component={NextLink} href={href} color="inherit" underline="hover">
          {story.title}
        </Link>
      </Typography>
      <Typography sx={{ color: "text.secondary", maxWidth: 620 }}>{story.excerpt}</Typography>
      <Link
        component={NextLink}
        href={href}
        color="text.primary"
        underline="none"
        aria-label={t("stories.readMoreAbout", { title: story.title })}
        sx={{
          alignSelf: "flex-start",
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          minHeight: 44,
          fontWeight: 700,
          borderBottom: "2px solid",
          borderColor: "secondary.main",
        }}
      >
        {t("stories.readMore")}
        <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden />
      </Link>
    </Stack>
  );
}
