"use client";

import { useEffect } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppButton } from "@components/ui/button";
import { useAppTranslation } from "@hooks/use-app-translation";
import { Container } from "@components/ui/container";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useAppTranslation();

  useEffect(() => {
    // Send to your error tracker (Sentry, etc.) here.
    console.error(error);
  }, [error]);

  return (
    <Container sx={{ py: 10 }}>
      <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
        <Typography component="h1" variant="h4" sx={{ fontWeight: 800 }}>
          {t("errorTitle")}
        </Typography>
        <Typography color="text.secondary">{t("errorDescription")}</Typography>
        <AppButton onClick={reset}>{t("tryAgain")}</AppButton>
      </Stack>
    </Container>
  );
}
