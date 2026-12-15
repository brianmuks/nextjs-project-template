"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Container } from "@components/ui/container";
import { appLinks } from "@config/app-links";
import { ListingImage } from "@features/listings/components/listing-image";
import { useAppTranslation } from "@hooks/use-app-translation";
import { formatDate } from "@utils/format-date";
import { theme } from "@styles/theme";
import type { Story } from "../types";
import { StoryGrid } from "./story-grid";

export function StoryArticle({ story, more }: { story: Story; more: Story[] }) {
  const { t } = useAppTranslation();

  return (
    <>
      <Container component="article" sx={{ py: "clamp(32px, 5vw, 56px)" }}>
        <Box sx={{ maxWidth: 760, mx: "auto" }}>
          <Link
            component={NextLink}
            href={appLinks.stories}
            color="text.primary"
            underline="hover"
            sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, minHeight: 44, fontWeight: 600 }}
          >
            <ArrowBackIcon sx={{ fontSize: 18 }} aria-hidden />
            {t("stories.back")}
          </Link>
          <Stack spacing={1.5} sx={{ my: 3 }}>
            <Typography variant="body2" color="text.secondary">
              {t("stories.meta", { category: story.category, minutes: story.readingMinutes })}
              {" · "}
              <time dateTime={story.publishedAt}>{formatDate(story.publishedAt)}</time>
            </Typography>
            <Typography variant="h1" sx={{ fontSize: "clamp(30px, 4vw, 48px)", lineHeight: 1.1 }}>
              {story.title}
            </Typography>
            <Typography sx={{ fontSize: 19, color: theme.colors.textSubtle }}>
              {story.excerpt}
            </Typography>
          </Stack>
          <ListingImage
            image={story.coverImage ?? undefined}
            placeholderLabel={t("stories.coverComingSoon")}
            aspectRatio="16 / 9"
            sizes="760px"
            priority
            rounded
          />
          <Stack spacing={2.5} sx={{ mt: 4, fontSize: 18, lineHeight: 1.7 }}>
            {story.body.map((paragraph) => (
              <Typography key={paragraph} sx={{ fontSize: "inherit", lineHeight: "inherit" }}>
                {paragraph}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Container>
      {more.length > 0 && (
        <Container component="section" sx={{ pb: "clamp(48px, 6vw, 80px)" }}>
          <Typography variant="h2" sx={{ fontSize: "clamp(24px, 2.6vw, 32px)", mb: 3 }}>
            {t("stories.more")}
          </Typography>
          <StoryGrid stories={more} />
        </Container>
      )}
    </>
  );
}
