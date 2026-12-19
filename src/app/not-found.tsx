"use client";

import { NotFoundContent } from "@components/site/not-found-content";
import { AppShell } from "@layouts/app-shell";

// Unmatched URLs render outside the (site) layout, so add the site chrome here.
export default function NotFound() {
  return (
    <AppShell>
      <NotFoundContent />
    </AppShell>
  );
}
