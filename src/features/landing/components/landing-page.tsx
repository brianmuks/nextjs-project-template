"use client";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import NextLink from "next/link";
import { ButtonLink } from "@components/ui/button-link";
import { Container } from "@components/ui/container";
import { SectionHeading } from "@components/ui/section-heading";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import { InquiryForm } from "@features/inquiries/components/inquiry-form";
import { NewsletterForm } from "@features/inquiries/components/newsletter-form";
import { ListingGrid } from "@features/listings/components/listing-grid";
import type { Listing } from "@features/listings/types";
import { StoryGrid } from "@features/stories/components/story-grid";
import type { Story } from "@features/stories/types";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";
import { Categories } from "./categories";
import { Hero } from "./hero";

function SeeAllLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      component={NextLink}
      href={href}
      color="text.primary"
      underline="none"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        minHeight: 44,
        fontWeight: 700,
        borderBottom: "2px solid",
      }}
    >
      {children}
      <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden />
    </Link>
  );
}

export function InquirySection({ id = "contact" }: { id?: string }) {
  const { t } = useAppTranslation();

  return (
    <Container component="section" id={id} sx={{ pt: "clamp(56px, 7vw, 96px)" }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          bgcolor: theme.colors.surfaceMuted,
          borderRadius: theme.borderRadius.lg,
          p: "clamp(24px, 4vw, 56px)",
        }}
      >
        <Stack spacing={2} sx={{ flex: "1 1 340px", minWidth: 0 }}>
          <Typography variant="overline" color="secondary" component="p">
            {t("inquiry.eyebrow")}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: "clamp(28px, 3.2vw, 40px)", lineHeight: 1.1 }}>
            {t("inquiry.title")}
          </Typography>
          <Typography sx={{ color: theme.colors.textSubtle }}>{t("inquiry.description")}</Typography>
          <ButtonLink
            href={whatsAppHref(t("whatsapp.generalMessage"))}
            external
            color="whatsapp"
            size="large"
            startIcon={<WhatsAppIcon />}
            sx={{ alignSelf: "flex-start", fontWeight: 700 }}
          >
            {t("whatsapp.chat")}
          </ButtonLink>
          <Stack spacing={0.75} sx={{ pt: 1, fontSize: 15 }}>
            <span>{appConfig.contact.phone}</span>
            <span>{appConfig.contact.email}</span>
            <Box component="span" sx={{ color: theme.colors.textSubtle }}>
              {appConfig.contact.address}
            </Box>
          </Stack>
        </Stack>
        <Box sx={{ flex: "1 1 420px", minWidth: 0 }}>
          <InquiryForm />
        </Box>
      </Box>
    </Container>
  );
}

export function NewsletterSection() {
  const { t } = useAppTranslation();

  return (
    <Container component="section" sx={{ py: "clamp(48px, 6vw, 80px)" }}>
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "common.white",
          borderRadius: theme.borderRadius.lg,
          p: "clamp(24px, 4vw, 48px)",
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Stack spacing={1} sx={{ flex: "1 1 360px" }}>
          <Typography variant="h2" sx={{ fontSize: "clamp(24px, 2.6vw, 32px)" }}>
            {t("newsletter.title")}
          </Typography>
          <Typography sx={{ color: "#CFCFCF" }}>{t("newsletter.description")}</Typography>
        </Stack>
        <NewsletterForm />
      </Box>
    </Container>
  );
}

type LandingPageProps = {
  featuredListings: Listing[];
  stories: Story[];
};

export function LandingPage({ featuredListings, stories }: LandingPageProps) {
  const { t } = useAppTranslation();

  return (
    <>
      <Hero />
      <Container component="section" sx={{ pt: "clamp(48px, 7vw, 88px)" }}>
        <SectionHeading
          eyebrow={t("featured.eyebrow")}
          title={t("featured.title")}
          action={<SeeAllLink href={appLinks.properties}>{t("featured.viewAll")}</SeeAllLink>}
        />
        <ListingGrid listings={featuredListings} />
      </Container>
      <Categories />
      <Container component="section" sx={{ pt: "clamp(56px, 7vw, 96px)" }}>
        <SectionHeading
          eyebrow={t("stories.eyebrow")}
          title={t("stories.title")}
          action={<SeeAllLink href={appLinks.stories}>{t("stories.all")}</SeeAllLink>}
        />
        <StoryGrid stories={stories} />
      </Container>
      <InquirySection />
      <NewsletterSection />
    </>
  );
}
