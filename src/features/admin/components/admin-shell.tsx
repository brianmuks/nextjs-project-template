"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import CloseIcon from "@mui/icons-material/Close";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import { LogoMark } from "@components/site/logo-mark";
import { appLinks } from "@config/app-links";
import { theme } from "@styles/theme";
import { adminLinks } from "../nav";
import { adminInquiries } from "../sample-data";

const SIDEBAR_WIDTH = 252;

const NAV = [
  { label: "Dashboard", href: adminLinks.dashboard, Icon: SpaceDashboardOutlinedIcon, exact: true },
  { label: "Properties", href: adminLinks.properties, Icon: HomeWorkOutlinedIcon },
  { label: "Stories & news", href: adminLinks.posts, Icon: ArticleOutlinedIcon },
  { label: "Inquiries", href: adminLinks.inquiries, Icon: ChatOutlinedIcon, badge: true },
];

function Brand() {
  return (
    <Link
      component={NextLink}
      href={adminLinks.dashboard}
      underline="none"
      color="text.primary"
      sx={{ display: "inline-flex", alignItems: "center", gap: 1.1 }}
    >
      <LogoMark size={28} />
      <Box component="span" sx={{ fontWeight: 700, fontSize: 19, letterSpacing: "-0.03em" }}>
        Fairworld
      </Box>
      <Box
        component="span"
        sx={{ ml: 0.5, px: 1, py: 0.25, borderRadius: 999, bgcolor: theme.colors.chip, fontSize: 12, fontWeight: 600 }}
      >
        Admin
      </Box>
    </Link>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const newInquiries = adminInquiries.filter((inquiry) => inquiry.status === "new").length;

  return (
    <Stack component="nav" aria-label="Admin" spacing={0.5}>
      {NAV.map(({ label, href, Icon, exact, badge }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            component={NextLink}
            href={href}
            onClick={onNavigate}
            underline="none"
            aria-current={active ? "page" : undefined}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              px: 1.5,
              minHeight: 44,
              borderRadius: theme.borderRadius.sm,
              color: active ? "text.primary" : "text.secondary",
              bgcolor: active ? theme.colors.chip : "transparent",
              fontWeight: active ? 600 : 500,
              fontSize: 15,
              "&:hover": { bgcolor: theme.colors.surfaceMuted, color: "text.primary" },
            }}
          >
            <Icon sx={{ fontSize: 20 }} aria-hidden />
            <Box component="span" sx={{ flex: 1 }}>
              {label}
            </Box>
            {badge && newInquiries > 0 && (
              <Box
                component="span"
                aria-label={`${newInquiries} new`}
                sx={{
                  minWidth: 22,
                  height: 22,
                  px: 0.75,
                  borderRadius: 999,
                  bgcolor: theme.colors.accent,
                  color: "common.white",
                  fontSize: 12,
                  fontWeight: 700,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {newInquiries}
              </Box>
            )}
          </Link>
        );
      })}
    </Stack>
  );
}

function SidebarFooter() {
  return (
    <Stack spacing={1.5} sx={{ mt: "auto" }}>
      <Link
        component={NextLink}
        href={appLinks.home}
        underline="hover"
        color="text.secondary"
        sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, fontSize: 14 }}
      >
        View website <NorthEastIcon sx={{ fontSize: 14 }} aria-hidden />
      </Link>
      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
        <Box
          aria-hidden
          sx={{ width: 36, height: 36, borderRadius: "50%", bgcolor: theme.colors.chip, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13 }}
        >
          FW
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 14, fontWeight: 600 }}>Fairworld team</Typography>
          <Typography sx={{ fontSize: 12, color: "text.secondary" }}>Sign-in comes with Supabase</Typography>
        </Box>
      </Stack>
    </Stack>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", bgcolor: "background.default" }}>
      <Box
        component="aside"
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          gap: 4,
          width: SIDEBAR_WIDTH,
          flex: `0 0 ${SIDEBAR_WIDTH}px`,
          position: "sticky",
          top: 0,
          height: "100vh",
          p: 2.5,
          bgcolor: "background.paper",
          borderRight: `1px solid ${theme.colors.border}`,
        }}
      >
        <Brand />
        <NavList />
        <SidebarFooter />
      </Box>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: "min(86vw, 300px)", p: 2.5, display: "flex", flexDirection: "column", gap: 3 } } }}
      >
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
          <Brand />
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <NavList onNavigate={() => setOpen(false)} />
        <SidebarFooter />
      </Drawer>

      <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <Stack
          direction="row"
          sx={{
            display: { xs: "flex", md: "none" },
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.25,
            bgcolor: "background.paper",
            borderBottom: `1px solid ${theme.colors.border}`,
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          <Brand />
          <IconButton aria-label="Open menu" onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
        </Stack>
        <Box
          role="note"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: { xs: 2, md: 4 },
            py: 1,
            fontSize: 13,
            color: theme.colors.textSubtle,
            bgcolor: theme.colors.chip,
          }}
        >
          <InfoOutlinedIcon sx={{ fontSize: 16 }} aria-hidden />
          Preview with sample data. Changes aren&apos;t saved until the database is connected.
        </Box>
        <Box component="main" id="main" sx={{ flex: 1, px: { xs: 2, sm: 3, md: 4 }, py: { xs: 3, md: 4 }, maxWidth: 1280, width: "100%" }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
