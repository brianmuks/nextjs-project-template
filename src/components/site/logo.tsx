import Box from "@mui/material/Box";
import { theme } from "@styles/theme";
import { LogoMark } from "./logo-mark";

// The Fairworld logo: red mark plus wordmark. The wordmark follows the page
// (ink on light, white on dark) so the logo never needs a black box behind it.
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1.1 }}>
      <LogoMark size={32} />
      <Box
        component="span"
        sx={{
          fontFamily: theme.typography.body,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          color: onDark ? "common.white" : "text.primary",
        }}
      >
        Fairworld
      </Box>
    </Box>
  );
}
