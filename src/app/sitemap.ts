import type { MetadataRoute } from "next";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";

// Add public routes here as the app grows.
const publicPaths = [appLinks.home];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({
    url: new URL(path, appConfig.url).toString(),
    changeFrequency: "weekly",
  }));
}
