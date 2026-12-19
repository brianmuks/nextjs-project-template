// Fairworld brand tokens: a light neutral base with charcoal ink, the logo's
// red kept to accents, and WhatsApp green for chat actions.
export const theme = {
  colors: {
    // Logo red, used as-is only for the logo mark and small decorative dots.
    brandRed: "#FE1511",
    primary: "#17191C",
    primaryDark: "#0E0F11",
    primarySoft: "#24272B",
    // Text-safe red (5.4:1 on white) for highlights, badges and links.
    accent: "#D4110D",
    accentDark: "#A80E0B",
    accentLight: "#FF6B5E",
    accentTint: "#FBE4E1",
    whatsapp: "#1B8A4B",
    whatsappDark: "#146B3A",
    whatsappBright: "#25A55F",
    background: "#F5F3EF",
    surface: "#FFFFFF",
    surfaceMuted: "#F7F6F3",
    chip: "#EEEBE6",
    imagePlaceholder: "#E2DED7",
    text: "#17191C",
    textMuted: "#585D63",
    textSubtle: "#3E4349",
    textOnDark: "#C9CCD1",
    border: "#E5E2DC",
    rule: "#DAD6CF",
    danger: "#B3261E",
    white: "#FFFFFF",
  },
  layout: {
    maxWidth: 1280,
    wideMaxWidth: 1344,
    gutter: "clamp(12px, 3vw, 32px)",
  },
  borderRadius: {
    sm: "16px",
    md: "24px",
    lg: "28px",
    xl: "32px",
    pill: "999px",
  },
  shadows: {
    sm: "0 8px 30px rgba(23, 25, 28, 0.06)",
    md: "0 24px 60px rgba(0, 0, 0, 0.25)",
    card: "0 1px 2px rgba(23,25,28,0.04), 0 8px 24px rgba(23,25,28,0.06)",
  },
  typography: {
    // CSS variables are set by next/font in src/app/layout.tsx.
    body: 'var(--font-body), Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    heading:
      'var(--font-heading), "Bricolage Grotesque", var(--font-body), Inter, system-ui, sans-serif',
  },
} as const;

export type AppTheme = typeof theme;
