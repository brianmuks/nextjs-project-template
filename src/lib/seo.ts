import type { Metadata } from "next";
import { appConfig } from "@config/app-config";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Share-preview image; defaults to the route's opengraph-image. */
  image?: { url: string; alt: string };
  type?: "website" | "article";
};

export function createMetadata(input: MetadataInput): Metadata {
  const url = new URL(input.path || "/", appConfig.url);

  return {
    title: input.title,
    description: input.description,
    metadataBase: new URL(appConfig.url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      siteName: appConfig.name,
      locale: "en_ZM",
      type: input.type ?? "website",
      ...(input.image && { images: [input.image] }),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
    },
  };
}
