import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { appLinks } from "@config/app-links";
import { StoryArticle } from "@features/stories/components/story-article";
import { getStories, getStoryBySlug } from "@features/stories/server/get-stories";
import { JsonLd } from "@lib/json-ld";
import { createMetadata } from "@lib/seo";
import { appConfig } from "@config/app-config";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const stories = await getStories();
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const story = await getStoryBySlug((await params).slug);
  if (!story) return {};

  return createMetadata({
    title: story.title,
    description: story.excerpt,
    path: appLinks.story(story.slug),
    type: "article",
    ...(story.coverImage && { image: story.coverImage }),
  });
}

export default async function StoryPage({ params }: PageProps) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  if (!story) notFound();

  const more = (await getStories()).filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: story.title,
          description: story.excerpt,
          datePublished: story.publishedAt,
          url: new URL(appLinks.story(story.slug), appConfig.url).toString(),
          publisher: { "@type": "Organization", name: appConfig.name },
          ...(story.coverImage && { image: [story.coverImage.url] }),
        }}
      />
      <StoryArticle story={story} more={more} />
    </>
  );
}
