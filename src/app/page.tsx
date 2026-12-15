import { DashboardOverview } from "@features/dashboard/components/dashboard-overview";
import { getDashboardSummary } from "@features/dashboard/server/get-dashboard-summary";
import { AppShell } from "@layouts/app-shell";

// Server component: fetch on the server, pass plain data to client components.
export default async function HomePage() {
  const summary = await getDashboardSummary();

  return (
    <AppShell>
      <DashboardOverview summary={summary} />
    </AppShell>
  );
}
