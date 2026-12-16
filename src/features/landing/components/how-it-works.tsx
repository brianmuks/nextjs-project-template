"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Container } from "@components/ui/container";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";

const STEPS = ["search", "chat", "move"] as const;

export function HowItWorks() {
  const { t } = useAppTranslation();

  return (
    <Container component="section" sx={{ pt: "clamp(56px, 7vw, 96px)" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
          gap: 2.5,
        }}
      >
        <Stack spacing={2} sx={{ justifyContent: "space-between", py: 1, pr: 1 }}>
          <Typography variant="h2" sx={{ fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: 1.02 }}>
            {t("how.title")}
          </Typography>
          <Typography color="text.secondary">{t("how.description")}</Typography>
        </Stack>
        {STEPS.map((step, index) => {
          const dark = index === STEPS.length - 1;
          return (
            <Stack
              key={step}
              spacing={1.75}
              sx={{
                p: 3.5,
                borderRadius: theme.borderRadius.md,
                bgcolor: dark ? "primary.main" : "background.paper",
                color: dark ? "common.white" : "text.primary",
              }}
            >
              <Box
                component="span"
                aria-hidden
                sx={{
                  fontFamily: theme.typography.heading,
                  fontWeight: 800,
                  fontSize: 44,
                  lineHeight: 1,
                  color: dark ? theme.colors.accentLight : theme.colors.accent,
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </Box>
              <Typography component="h3" sx={{ fontSize: 19, fontWeight: 700 }}>
                {t(`how.${step}Title`)}
              </Typography>
              <Typography sx={{ fontSize: 15, color: dark ? theme.colors.textOnDark : "text.secondary" }}>
                {t(`how.${step}Text`)}
              </Typography>
            </Stack>
          );
        })}
      </Box>
    </Container>
  );
}
