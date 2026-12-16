import { createTheme, type Shadows } from "@mui/material/styles";
import { theme } from "./theme";

const headingFont = theme.typography.heading;

declare module "@mui/material/styles" {
  interface Palette {
    whatsapp: Palette["primary"];
  }
  interface PaletteOptions {
    whatsapp?: PaletteOptions["primary"];
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    whatsapp: true;
  }
}

declare module "@mui/material/Fab" {
  interface FabPropsColorOverrides {
    whatsapp: true;
  }
}

export const muiTheme = createTheme({
  palette: {
    primary: {
      main: theme.colors.primary,
      dark: theme.colors.primaryDark,
      contrastText: theme.colors.white,
    },
    secondary: {
      main: theme.colors.accent,
      dark: theme.colors.accentDark,
      contrastText: theme.colors.white,
    },
    whatsapp: {
      main: theme.colors.whatsapp,
      dark: theme.colors.whatsappDark,
      contrastText: theme.colors.white,
    },
    error: { main: theme.colors.danger },
    background: {
      default: theme.colors.background,
      paper: theme.colors.surface,
    },
    text: {
      primary: theme.colors.text,
      secondary: theme.colors.textMuted,
    },
    divider: theme.colors.border,
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    "none",
    ...Array(24).fill(theme.shadows.card),
  ] as unknown as Shadows,
  typography: {
    fontFamily: theme.typography.body,
    h1: { fontFamily: headingFont, fontWeight: 800, letterSpacing: "-0.035em" },
    h2: { fontFamily: headingFont, fontWeight: 800, letterSpacing: "-0.03em" },
    h3: { fontFamily: headingFont, fontWeight: 700 },
    h4: { fontFamily: headingFont, fontWeight: 800 },
    h5: { fontFamily: headingFont, fontWeight: 700 },
    h6: { fontFamily: headingFont, fontWeight: 700 },
    overline: {
      fontWeight: 600,
      letterSpacing: "0.08em",
      fontSize: "0.8125rem",
      lineHeight: 1.5,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: { minHeight: 44, borderRadius: 999, paddingInline: 20, fontWeight: 600 },
        sizeLarge: { minHeight: 54, paddingInline: 26, fontWeight: 700 },
        outlined: { borderWidth: 1.5 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 14, backgroundColor: theme.colors.surfaceMuted },
        notchedOutline: { borderColor: "transparent" },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 700, borderRadius: 999 },
      },
    },
  },
});
