"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { Story } from "../types";
import { StoryCard } from "./story-card";

export function StoryGrid({
  stories,
  layout = "grid",
}: {
  stories: Story[];
  /** "feature": the first story large, the rest listed beside it. */
  layout?: "grid" | "feature";
}) {
  if (layout === "feature" && stories.length > 1) {
    const [lead, ...rest] = stories;
    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.25fr 1fr" },
          gap: { xs: 4, md: 6 },
          alignItems: "start",
        }}
      >
        <StoryCard story={lead} />
        <Stack spacing={3.5}>
          {rest.map((story) => (
            <StoryCard key={story.slug} story={story} variant="compact" />
          ))}
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
        gap: 3.5,
      }}
    >
      {stories.map((story) => (
        <StoryCard key={story.slug} story={story} />
      ))}
    </Box>
  );
}
