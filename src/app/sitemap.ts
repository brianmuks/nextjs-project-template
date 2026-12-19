import type { MetadataRoute } from "next";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import { getAllListings } from "@features/listings/server/get-listings";
import { getStories } from "@features/stories/server/get-stories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const absolute = (path: string) => new URL(path, appConfig.url).toString();
  const [listings, stories] = await Promise.all([getAllListings(), getStories()]);

  return [
    { url: absolute(appLinks.home), changeFrequency: "daily", priority: 1 },
    { url: absolute(appLinks.properties), changeFrequency: "daily", priority: 0.9 },
    { url: absolute(appLinks.stories), changeFrequency: "weekly", priority: 0.6 },
    { url: absolute(appLinks.about), changeFrequency: "monthly", priority: 0.6 },
    ...listings.map((listing) => ({
      url: absolute(appLinks.property(listing.slug)),
      lastModified: listing.publishedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...stories.map((story) => ({
      url: absolute(appLinks.story(story.slug)),
      lastModified: story.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
