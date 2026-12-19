import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { theme } from "@styles/theme";
import type { Service } from "../content";

export function ServiceCard({
  service,
  index,
  showPoints = false,
}: {
  service: Service;
  index: number;
  showPoints?: boolean;
}) {
  return (
    <Stack
      component="article"
      spacing={1.5}
      sx={{
        p: { xs: 3, md: 3.5 },
        borderRadius: theme.borderRadius.md,
        bgcolor: "background.paper",
        border: `1px solid ${theme.colors.border}`,
        height: "100%",
      }}
    >
      <Box
        component="span"
        aria-hidden
        sx={{ fontFamily: theme.typography.heading, fontWeight: 700, fontSize: 14, color: theme.colors.accent }}
      >
        {String(index + 1).padStart(2, "0")}
      </Box>
      <Typography component="h3" sx={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.01em" }}>
        {service.title}
      </Typography>
      <Typography sx={{ fontSize: 15, color: "text.secondary" }}>{service.summary}</Typography>
      {showPoints && (
        <Box
          component="ul"
          sx={{
            m: 0,
            pl: 0,
            listStyle: "none",
            display: "grid",
            gap: 0.75,
            pt: 1,
            borderTop: `1px solid ${theme.colors.border}`,
            fontSize: 14,
            "& li": { display: "flex", gap: 1, alignItems: "baseline" },
            "& li::before": {
              content: '""',
              flex: "0 0 6px",
              height: 6,
              borderRadius: "50%",
              bgcolor: theme.colors.brandRed,
              transform: "translateY(-2px)",
            },
          }}
        >
          {service.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </Box>
      )}
    </Stack>
  );
}
