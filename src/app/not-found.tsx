"use client";

import Link from "next/link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { AppShell } from "@layouts/app-shell";

// Client component because translations come from react-i18next, which
// can't be imported in server components.
export default function NotFound() {
  const { t } = useAppTranslation();

  return (
    <AppShell>
      <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
        <Typography component="h1" variant="h4" sx={{ fontWeight: 800 }}>
          {t("notFoundTitle")}
        </Typography>
        <Typography color="text.secondary">
          {t("notFoundDescription")}
        </Typography>
        <Link href={appLinks.home}>{t("backHome")}</Link>
      </Stack>
    </AppShell>
  );
}
