"use client";

import NextLink from "next/link";
import Link from "@mui/material/Link";

export function OutlinePillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      component={NextLink}
      href={href}
      color="text.primary"
      underline="none"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        minHeight: 48,
        px: 2.5,
        fontWeight: 600,
        border: "1.5px solid",
        borderColor: "text.primary",
        borderRadius: 999,
        transition: "background-color 150ms, color 150ms",
        "&:hover": { bgcolor: "primary.main", color: "common.white" },
      }}
    >
      {children}
    </Link>
  );
}
