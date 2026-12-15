import Box, { type BoxProps } from "@mui/material/Box";
import { theme } from "@styles/theme";

// Centred page-width wrapper used by every section.
export function Container({ sx, ...props }: BoxProps) {
  return (
    <Box
      {...props}
      sx={[
        {
          maxWidth: theme.layout.maxWidth,
          mx: "auto",
          px: theme.layout.gutter,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
}
