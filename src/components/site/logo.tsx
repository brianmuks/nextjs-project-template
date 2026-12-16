import Box from "@mui/material/Box";
import { theme } from "@styles/theme";

// Wordmark with a house mark; swap for the logo file once it's supplied.
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
      <Box
        component="span"
        sx={{
          width: 34,
          height: 34,
          borderRadius: "10px",
          bgcolor: onDark ? "common.white" : "primary.main",
          display: "grid",
          placeItems: "center",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={theme.colors.accentLight} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20V10l8-6 8 6v10" />
          <path d="M9 20v-5h6v5" />
        </svg>
      </Box>
      <Box
        component="span"
        sx={{
          fontFamily: theme.typography.heading,
          fontWeight: 800,
          fontSize: 21,
          letterSpacing: "-0.02em",
          color: onDark ? "common.white" : "text.primary",
        }}
      >
        fairworld
      </Box>
    </Box>
  );
}
