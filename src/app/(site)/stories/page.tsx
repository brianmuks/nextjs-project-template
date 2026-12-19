import type { Metadata } from "next";
import { appLinks } from "@config/app-links";
import { StoriesIndex } from "@features/stories/components/stories-index";
import { getStories } from "@features/stories/server/get-stories";
import { getServerT } from "@lib/i18n/server-t";
import { createMetadata } from "@lib/seo";

const t = getServerT();

export const metadata: Metadata = createMetadata({
  title: t("seo.storiesTitle"),
  description: t("seo.storiesDescription"),
  path: appLinks.stories,
});

export default async function StoriesPage() {
  return <StoriesIndex stories={await getStories()} />;
}
