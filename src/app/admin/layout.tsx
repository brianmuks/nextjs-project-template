import type { Metadata } from "next";
import { AdminShell } from "@features/admin/components/admin-shell";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Fairworld admin" },
  robots: { index: false, follow: false },
};

// The admin panel (CMS). Sign-in and saving arrive with Supabase.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
