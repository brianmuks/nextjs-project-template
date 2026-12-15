"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Container } from "@components/ui/container";
import { appConfig } from "@config/app-config";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";

export function SiteFooter() {
  const { t } = useAppTranslation();

  const columns = [
    {
      title: t("footer.properties"),
      links: [
        { label: t("footer.housesForSale"), href: `${appLinks.properties}?purpose=sale&category=house` },
        { label: t("footer.toLet"), href: `${appLinks.properties}?purpose=rent` },
        { label: t("footer.commercial"), href: `${appLinks.properties}?category=commercial` },
        { label: t("footer.land"), href: `${appLinks.properties}?category=land` },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("nav.stories"), href: appLinks.stories },
        { label: t("nav.contact"), href: appLinks.contact },
      ],
    },
  ];

  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", fontSize: 14 }}>
      <Container
        sx={{
          pt: 6,
          pb: 4,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
          gap: 4,
        }}
      >
        <Stack spacing={1.25}>
          <Typography
            component="p"
            sx={{
              fontFamily: theme.typography.heading,
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: "0.04em",
            }}
          >
            FAIRWORLD
          </Typography>
          <Typography variant="body2" sx={{ color: theme.colors.textSubtle }}>
            {t("footer.tagline")} {appConfig.contact.offices}.
          </Typography>
        </Stack>
        {columns.map((column) => (
          <Stack key={column.title} spacing={1}>
            <Typography component="p" variant="body2" sx={{ fontWeight: 700 }}>
              {column.title}
            </Typography>
            {column.links.map((link) => (
              <Link
                key={link.href}
                component={NextLink}
                href={link.href}
                variant="body2"
                underline="hover"
                sx={{ color: theme.colors.textSubtle }}
              >
                {link.label}
              </Link>
            ))}
          </Stack>
        ))}
        <Stack spacing={1} sx={{ color: theme.colors.textSubtle }}>
          <Typography component="p" variant="body2" sx={{ fontWeight: 700, color: "text.primary" }}>
            {t("footer.contact")}
          </Typography>
          <Link
            href={`tel:${appConfig.contact.phone.replace(/\s/g, "")}`}
            variant="body2"
            color="inherit"
            underline="hover"
          >
            {appConfig.contact.phone}
          </Link>
          <Link
            href={`mailto:${appConfig.contact.email}`}
            variant="body2"
            color="inherit"
            underline="hover"
          >
            {appConfig.contact.email}
          </Link>
          <Typography variant="body2">{appConfig.contact.address}</Typography>
        </Stack>
      </Container>
      <Container sx={{ pb: 12, color: "text.secondary", fontSize: 13 }}>
        {t("footer.copyright", { year: new Date().getFullYear() })}
      </Container>
    </Box>
  );
}
