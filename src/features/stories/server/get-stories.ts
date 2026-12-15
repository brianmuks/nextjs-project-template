import "server-only";
import { cache } from "react";
import { z } from "zod";
import { storySchema } from "../types";
import { sampleStories } from "./sample-stories";

// Swap this loader for the CMS once the source of stories is confirmed.
const loadStories = cache(async () =>
  z
    .array(storySchema)
    .parse(sampleStories)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
);

export async function getStories(limit?: number) {
  const stories = await loadStories();
  return limit ? stories.slice(0, limit) : stories;
}

export async function getStoryBySlug(slug: string) {
  const stories = await loadStories();
  return stories.find((story) => story.slug === slug) ?? null;
}
