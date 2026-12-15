import Link from "next/link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { appLinks } from "@config/app-links";
import { AppShell } from "@layouts/app-shell";
import i18n from "@lib/i18n";

export default function NotFound() {
  const t = i18n.t.bind(i18n);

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
