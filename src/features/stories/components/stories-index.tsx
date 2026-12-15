"use client";

import { Container } from "@components/ui/container";
import { SectionHeading } from "@components/ui/section-heading";
import { useAppTranslation } from "@hooks/use-app-translation";
import type { Story } from "../types";
import { StoryGrid } from "./story-grid";

export function StoriesIndex({ stories }: { stories: Story[] }) {
  const { t } = useAppTranslation();

  return (
    <Container sx={{ py: "clamp(40px, 6vw, 72px)" }}>
      <SectionHeading eyebrow={t("stories.eyebrow")} title={t("stories.title")} component="h1" />
      <StoryGrid stories={stories} />
    </Container>
  );
}
