"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { ButtonLink } from "@components/ui/button-link";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";
import { Logo } from "./logo";

// Active state uses the path only: reading the query string here would make
// every page render client-side.
type NavItem = { label: string; href: string; match?: (path: string) => boolean };

export function SiteHeader() {
  const { t } = useAppTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { label: t("nav.buy"), href: `${appLinks.properties}?purpose=sale` },
    { label: t("nav.rent"), href: `${appLinks.properties}?purpose=rent` },
    { label: t("nav.commercial"), href: `${appLinks.properties}?category=commercial` },
    { label: t("nav.land"), href: `${appLinks.properties}?category=land` },
    { label: t("nav.stories"), href: appLinks.stories, match: (path) => path.startsWith(appLinks.stories) },
    { label: t("nav.about"), href: appLinks.about, match: (path) => path === appLinks.about },
  ];

  return (
    <>
      <Box
        component="header"
        sx={{ position: "sticky", top: 0, zIndex: "appBar", pt: 1.75, px: theme.layout.gutter }}
      >
        <Box
          sx={{
            maxWidth: theme.layout.maxWidth,
            mx: "auto",
            bgcolor: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(12px)",
            border: 1,
            borderColor: "divider",
            borderRadius: theme.borderRadius.lg,
            py: 1,
            pr: 1,
            pl: { xs: 1.5, sm: 2.5 },
            display: "flex",
            alignItems: "center",
            gap: "8px 24px",
            boxShadow: theme.shadows.sm,
          }}
        >
          <Link component={NextLink} href={appLinks.home} aria-label={t("nav.home")} underline="none" sx={{ flex: "0 0 auto" }}>
            <Logo />
          </Link>

          <Box
            component="nav"
            aria-label={t("nav.main")}
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 0.25,
              flex: 1,
              justifyContent: "center",
              minWidth: 0,
            }}
          >
            {navItems.map((item) => {
              const active = item.match?.(pathname) ?? false;
              return (
                <Link
                  key={item.href}
                  component={NextLink}
                  href={item.href}
                  underline="none"
                  aria-current={active ? "page" : undefined}
                  sx={{
                    px: 1.75,
                    py: 1.25,
                    fontWeight: active ? 600 : 500,
                    fontSize: 15,
                    whiteSpace: "nowrap",
                    borderRadius: 999,
                    color: active ? "text.primary" : theme.colors.textSubtle,
                    bgcolor: active ? theme.colors.chip : "transparent",
                    "&:hover": { bgcolor: theme.colors.chip },
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </Box>

          <Stack direction="row" spacing={0.75} sx={{ ml: "auto", alignItems: "center" }}>
            <ButtonLink
              href={appLinks.contact}
              variant="text"
              sx={{ display: { xs: "none", sm: "inline-flex" }, color: "text.primary" }}
            >
              {t("nav.listProperty")}
            </ButtonLink>
            <ButtonLink
              href={whatsAppHref(t("whatsapp.generalMessage"))}
              external
              endIcon={<NorthEastIcon sx={{ fontSize: "16px !important" }} />}
              sx={{
                whiteSpace: "nowrap",
                "& .MuiButton-endIcon": { display: { xs: "none", sm: "inherit" } },
                // Very small phones: the floating WhatsApp button covers this.
                "@media (max-width: 359.95px)": { display: "none" },
              }}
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
        </Box>
      </Box>

      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        slotProps={{ paper: { sx: { bgcolor: "background.default" } } }}
      >
        <Box sx={{ width: 280, p: 2 }}>
          <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
            <IconButton aria-label={t("nav.closeMenu")} onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Stack component="nav" aria-label={t("nav.main")} spacing={0.5}>
            {[...navItems, { label: t("nav.contact"), href: appLinks.contact }].map((item) => (
              <Link
                key={item.href}
                component={NextLink}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                underline="none"
                color="text.primary"
                sx={{ py: 1.5, px: 1, fontWeight: 600, fontSize: 18 }}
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
