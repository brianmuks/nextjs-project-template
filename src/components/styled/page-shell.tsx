"use client";

import { styled } from "@mui/material/styles";

// Uses MUI's Emotion-based styled() so styles are server-rendered through
// AppRouterCacheProvider and share the MUI theme. Avoid adding a second
// CSS-in-JS library: it needs its own SSR registry or styles flash in.
export const PageShell = styled("main")(({ theme }) => ({
  minHeight: "100vh",
  background: `linear-gradient(180deg, rgba(255, 255, 255, 0.92), ${theme.palette.background.default}), ${theme.palette.background.default}`,
}));

export const PageSection = styled("section")({
  width: "min(1120px, calc(100% - 32px))",
  margin: "0 auto",
  padding: "56px 0",
});
