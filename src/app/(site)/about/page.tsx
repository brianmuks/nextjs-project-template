import type { Metadata } from "next";
import { appLinks } from "@config/app-links";
import { AboutPage } from "@features/company/components/about-page";
import { getServerT } from "@lib/i18n/server-t";
import { createMetadata } from "@lib/seo";

const t = getServerT();

export const metadata: Metadata = createMetadata({
  title: t("seo.aboutTitle"),
  description: t("seo.aboutDescription"),
  path: appLinks.about,
});

export default function About() {
  return <AboutPage />;
}
