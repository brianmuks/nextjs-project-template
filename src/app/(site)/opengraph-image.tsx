import { getServerT } from "@lib/i18n/server-t";
import { ogCard, ogSize } from "@lib/og-card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Fairworld Properties";

export default function Image() {
  const t = getServerT();
  return ogCard({
    eyebrow: t("hero.eyebrow"),
    title: `${t("hero.title")}${t("hero.titleAccent")}`,
    lines: [t("hero.factOffices")],
  });
}
