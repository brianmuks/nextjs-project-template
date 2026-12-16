"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { ButtonLink } from "@components/ui/button-link";
import { Container } from "@components/ui/container";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import { InquiryForm } from "@features/inquiries/components/inquiry-form";
import { NewsletterForm } from "@features/inquiries/components/newsletter-form";
import type { Listing } from "@features/listings/types";
import { StoryGrid } from "@features/stories/components/story-grid";
import type { Story } from "@features/stories/types";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";
import { FeaturedBento } from "./featured-bento";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { QuickLinks } from "./quick-links";

const sectionTitleSx = {
  m: 0,
  fontSize: "clamp(34px, 4.4vw, 60px)",
  lineHeight: 1,
  maxWidth: 720,
} as const;

export function OutlinePillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      component={NextLink}
      href={href}
      color="text.primary"
      underline="none"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        minHeight: 48,
        px: 2.5,
        fontWeight: 600,
        border: "1.5px solid",
        borderColor: "text.primary",
        borderRadius: 999,
        transition: "background-color 150ms, color 150ms",
        "&:hover": { bgcolor: "primary.main", color: "common.white" },
      }}
    >
      {children}
    </Link>
  );
}

function SectionHeader({ title, action }: { title: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Stack
      direction="row"
      sx={{ flexWrap: "wrap", gap: 2, alignItems: "flex-end", justifyContent: "space-between", mb: 3.5 }}
    >
      <Typography variant="h2" sx={sectionTitleSx}>
        {title}
      </Typography>
      {action}
    </Stack>
  );
}

export function InquirySection({ id = "contact" }: { id?: string }) {
  const { t } = useAppTranslation();

  return (
    <Box
      component="section"
      id={id}
      sx={{ maxWidth: theme.layout.wideMaxWidth, mx: "auto", px: theme.layout.gutter, pt: "clamp(56px, 7vw, 96px)" }}
    >
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "common.white",
          borderRadius: theme.borderRadius.xl,
          p: "clamp(24px, 5vw, 64px)",
          display: "flex",
          flexWrap: "wrap",
          gap: 5,
        }}
      >
        <Stack spacing={2.5} sx={{ flex: "1 1 360px", minWidth: 0 }}>
          <Typography variant="h2" sx={sectionTitleSx}>
            {t("inquiry.title")}
          </Typography>
          <Typography sx={{ color: theme.colors.textOnDark, maxWidth: 460 }}>{t("inquiry.description")}</Typography>
          <ButtonLink
            href={whatsAppHref(t("whatsapp.generalMessage"))}
            external
            size="large"
            startIcon={<WhatsAppIcon />}
            sx={{
              alignSelf: "flex-start",
              bgcolor: theme.colors.whatsappBright,
              "&:hover": { bgcolor: theme.colors.whatsapp },
            }}
          >
            {t("whatsapp.chat")}
          </ButtonLink>
          <Stack spacing={0.75} sx={{ fontSize: 15, color: theme.colors.textOnDark, mt: "auto !important", pt: 2 }}>
            <span>{appConfig.contact.phone}</span>
            <span>{appConfig.contact.email}</span>
            <span>{appConfig.contact.address}</span>
          </Stack>
        </Stack>
        <Box sx={{ flex: "1 1 440px", minWidth: 0 }}>
          <InquiryForm />
        </Box>
      </Box>
    </Box>
  );
}

export function NewsletterSection() {
  const { t } = useAppTranslation();

  return (
    <Container component="section" sx={{ py: "clamp(56px, 7vw, 96px)" }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px 48px",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: `1px solid ${theme.colors.rule}`,
          borderBottom: `1px solid ${theme.colors.rule}`,
          py: 5,
        }}
      >
        <Typography
          variant="h2"
          sx={{ flex: "1 1 380px", minWidth: 0, fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 1.05 }}
        >
          {t("newsletter.title")}
          <Box component="span" sx={{ color: "secondary.main" }}>
            {t("newsletter.titleAccent")}
          </Box>
          .
        </Typography>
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
      <Hero featured={featuredListings[0]} />
      <QuickLinks />
      <Container component="section" sx={{ pt: "clamp(56px, 7vw, 96px)" }}>
        <SectionHeader
          title={t("featured.title")}
          action={
            <OutlinePillLink href={appLinks.properties}>
              {t("featured.viewAll")}
              <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden />
            </OutlinePillLink>
          }
        />
        <FeaturedBento listings={featuredListings} />
      </Container>
      <HowItWorks />
      <Container component="section" sx={{ pt: "clamp(56px, 7vw, 96px)" }}>
        <SectionHeader
          title={t("stories.title")}
          action={<OutlinePillLink href={appLinks.stories}>{t("stories.all")}</OutlinePillLink>}
        />
        <StoryGrid stories={stories} layout="feature" />
      </Container>
      <InquirySection />
      <NewsletterSection />
    </>
  );
}
