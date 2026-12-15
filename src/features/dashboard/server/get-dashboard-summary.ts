import "server-only";
import { appConfig } from "@config/app-config";

export type DashboardSummary = {
  appName: string;
};

// Server-only data access. Read databases, secrets and private APIs here:
// the "server-only" import makes the build fail if a client component imports it.
export async function getDashboardSummary(): Promise<DashboardSummary> {
  return { appName: appConfig.name };
}
