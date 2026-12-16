// Fairworld brand tokens (modern direction, Dec 2026): warm sand ground,
// deep green ink, copper accent, WhatsApp green for chat actions.
export const theme = {
  colors: {
    primary: "#14201B",
    primaryDark: "#0B1310",
    primarySoft: "#1E2D27",
    accent: "#B04F22",
    accentDark: "#8E3E19",
    accentLight: "#E8A87C",
    whatsapp: "#1B8A4B",
    whatsappDark: "#146B3A",
    whatsappBright: "#25A55F",
    background: "#F4F1EA",
    surface: "#FFFFFF",
    surfaceMuted: "#F6F4EF",
    chip: "#EFEAE0",
    imagePlaceholder: "#E3DDD1",
    text: "#14201B",
    textMuted: "#4F5C56",
    textSubtle: "#3B4842",
    textOnDark: "#CBD6D0",
    border: "#E4DED2",
    rule: "#DDD6C8",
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
    sm: "0 8px 30px rgba(20, 32, 27, 0.06)",
    md: "0 24px 60px rgba(0, 0, 0, 0.25)",
    card: "0 1px 2px rgba(20,32,27,0.04), 0 8px 24px rgba(20,32,27,0.06)",
  },
  typography: {
    // CSS variables are set by next/font in src/app/layout.tsx.
    body: 'var(--font-body), Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    heading:
      'var(--font-heading), "Bricolage Grotesque", var(--font-body), Inter, system-ui, sans-serif',
  },
} as const;

export type AppTheme = typeof theme;
