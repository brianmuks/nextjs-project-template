"use client";

import { useState } from "react";
import NextLink from "next/link";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { ButtonLink } from "@components/ui/button-link";
import { Container } from "@components/ui/container";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";

export function SiteHeader() {
  const { t } = useAppTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: t("nav.buy"), href: `${appLinks.properties}?purpose=sale` },
    { label: t("nav.rent"), href: `${appLinks.properties}?purpose=rent` },
    {
      label: t("nav.commercial"),
      href: `${appLinks.properties}?category=commercial`,
    },
    { label: t("nav.land"), href: `${appLinks.properties}?category=land` },
    { label: t("nav.stories"), href: appLinks.stories },
    { label: t("nav.contact"), href: appLinks.contact },
  ];

  return (
    <>
      <Box
        component="header"
        sx={{
          bgcolor: "rgba(250, 248, 245, 0.82)",
          backdropFilter: "saturate(180%) blur(14px)",
          borderBottom: 1,
          borderColor: "divider",
          position: "sticky",
          top: 0,
          zIndex: "appBar",
        }}
      >
        <Container
          sx={{ py: 1.75, display: "flex", alignItems: "center", gap: "12px 32px" }}
        >
          <Link
            component={NextLink}
            href={appLinks.home}
            aria-label={t("nav.home")}
            underline="none"
            color="text.primary"
            sx={{ flex: "0 0 auto" }}
          >
            {/* Text wordmark until the logo file is supplied. */}
            <Typography
              component="span"
              sx={{
                fontFamily: theme.typography.heading,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.04em",
              }}
            >
              FAIRWORLD
            </Typography>
          </Link>

          <Box
            component="nav"
            aria-label={t("nav.main")}
            sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, flex: 1, minWidth: 0 }}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                component={NextLink}
                href={item.href}
                underline="none"
                color="text.primary"
                sx={{
                  px: 1.5,
                  py: 1.25,
                  fontWeight: 500,
                  fontSize: 15,
                  whiteSpace: "nowrap",
                  borderRadius: 999,
                  "&:hover": { bgcolor: theme.colors.surfaceMuted },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>

          <Stack direction="row" spacing={1.25} sx={{ ml: "auto", alignItems: "center" }}>
            <ButtonLink
              href={appLinks.contact}
              variant="text"
              color="primary"
              sx={{ display: { xs: "none", sm: "inline-flex" } }}
            >
              {t("nav.listProperty")}
            </ButtonLink>
            <ButtonLink
              href={whatsAppHref(t("whatsapp.generalMessage"))}
              external
              color="primary"
              startIcon={<WhatsAppIcon />}
            >
              {t("nav.enquire")}
            </ButtonLink>
            <IconButton
              aria-label={t("nav.openMenu")}
              onClick={() => setMenuOpen(true)}
              sx={{ display: { md: "none" }, width: 44, height: 44 }}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Container>
      </Box>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 280, p: 2 }} role="presentation">
          <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
            <IconButton
              aria-label={t("nav.closeMenu")}
              onClick={() => setMenuOpen(false)}
            >
              <CloseIcon />
            </IconButton>
          </Stack>
          <Stack component="nav" aria-label={t("nav.main")} spacing={0.5}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                component={NextLink}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                underline="none"
                color="text.primary"
                sx={{ py: 1.5, px: 1, fontWeight: 600, fontSize: 17 }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>
        </Box>
      </Drawer>
    </>
  );
}
