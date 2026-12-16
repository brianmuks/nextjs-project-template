"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { theme } from "@styles/theme";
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
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3.5 }}>
        <Box sx={{ flex: "3 1 520px", minWidth: 0 }}>
          <StoryCard story={lead} />
        </Box>
        <Stack
          sx={{
            flex: "2 1 340px",
            minWidth: 0,
            "& > article:not(:last-of-type)": { borderBottom: `1px solid ${theme.colors.rule}` },
          }}
        >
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
