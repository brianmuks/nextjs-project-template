"use client";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import { observer } from "mobx-react-lite";
import { AppButton } from "@components/ui/button";
import { useAppTranslation } from "@hooks/use-app-translation";
import { useStore } from "@state/root-store";
import { formatDate } from "@utils/format-date";
import type { DashboardSummary } from "../server/get-dashboard-summary";
import { useDashboardHealth } from "../hooks/use-dashboard-health";
import { ProjectForm } from "./project-form";

type DashboardOverviewProps = {
  summary: DashboardSummary;
};

export const DashboardOverview = observer(function DashboardOverview({
  summary,
}: DashboardOverviewProps) {
  const { t, i18n } = useAppTranslation();
  const { sessionStore } = useStore();
  const health = useDashboardHealth();

  return (
    <Stack spacing={4}>
      <Stack spacing={1.5}>
        <Chip label={t("heroBadge")} color="primary" sx={{ width: "fit-content" }} />
        <Typography component="h1" variant="h3" sx={{ fontWeight: 800 }}>
          {t("heroTitle")}
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          {t("heroDescription")}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t("serverRendered", { name: summary.appName })}
        </Typography>
      </Stack>

      <Paper
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          p: 3,
        }}
      >
        <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
            {t("starterWiring")}
          </Typography>
          <Typography color="text.secondary">
            {t(sessionStore.sidebarOpen ? "sidebarState_open" : "sidebarState_closed")}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <AppButton onClick={sessionStore.toggleSidebar}>
              {t("toggleState")}
            </AppButton>
            <AppButton
              color="secondary"
              onClick={health.checkHealth}
              disabled={health.status === "loading"}
            >
              {health.status === "loading" ? t("checking") : t("cta")}
            </AppButton>
          </Stack>
          {health.status === "success" && (
            <Typography color="success.main" role="status">
              {t("healthReady", {
                time: formatDate(health.data.timestamp, i18n.language),
              })}
            </Typography>
          )}
          {health.status === "error" && (
            <Typography color="error.main" role="alert">
              {t("healthFailed", { error: health.error })}
            </Typography>
          )}
        </Stack>
      </Paper>

      <Paper
        elevation={0}
        sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2, p: 3 }}
      >
        <ProjectForm />
      </Paper>
    </Stack>
  );
});
