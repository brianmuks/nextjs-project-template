import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Providers } from "./providers";
import { DEFAULT_LOCALE } from "@constants/locales";
import { AppShell } from "@layouts/app-shell";
import { getServerT } from "@lib/i18n/server-t";
import { createMetadata } from "@lib/seo";
import { theme } from "@styles/theme";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const t = getServerT();

export const metadata: Metadata = {
  ...createMetadata({
    title: t("seo.homeTitle"),
    description: t("seo.homeDescription"),
    path: "",
  }),
  title: { default: t("seo.homeTitle"), template: `%s | ${t("appName")}` },
};

export const viewport: Viewport = {
  themeColor: theme.colors.background,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      className={`${bodyFont.variable} ${headingFont.variable}`}
    >
      <body>
        <NextTopLoader color={theme.colors.accent} showSpinner={false} />
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
