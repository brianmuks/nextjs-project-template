// Fairworld brand tokens: black and white with a red accent, green for
// WhatsApp actions. Matches the landing page design.
export const theme = {
  colors: {
    primary: "#121212",
    primaryDark: "#000000",
    accent: "#D90000",
    accentDark: "#B00000",
    whatsapp: "#1B8A4B",
    whatsappDark: "#146B3A",
    background: "#FFFFFF",
    surface: "#FFFFFF",
    surfaceMuted: "#F6F5F3",
    imagePlaceholder: "#ECEAE6",
    text: "#121212",
    textMuted: "#5C5C5C",
    textSubtle: "#4A4A4A",
    border: "#E6E4E0",
    inputBorder: "#D6D3CE",
    danger: "#D90000",
    white: "#FFFFFF",
  },
  layout: {
    maxWidth: 1240,
    gutter: "clamp(16px, 4vw, 40px)",
  },
  borderRadius: {
    sm: "8px",
    md: "14px",
    lg: "20px",
    pill: "999px",
  },
  shadows: {
    sm: "0 1px 3px rgba(0, 0, 0, 0.08)",
    md: "0 20px 48px rgba(0, 0, 0, 0.28)",
  },
  typography: {
    // CSS variables are set by next/font in src/app/layout.tsx.
    body: 'var(--font-body), Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    heading:
      'var(--font-heading), "Plus Jakarta Sans", var(--font-body), Inter, system-ui, sans-serif',
  },
} as const;

export type AppTheme = typeof theme;
