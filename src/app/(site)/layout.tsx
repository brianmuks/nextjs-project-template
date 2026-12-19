import { AppShell } from "@layouts/app-shell";

// Public website: header, footer and the floating WhatsApp button.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
