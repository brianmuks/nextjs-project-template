"use client";

import Box from "@mui/material/Box";
import type { Story } from "../types";
import { StoryCard } from "./story-card";

export function StoryGrid({ stories }: { stories: Story[] }) {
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
