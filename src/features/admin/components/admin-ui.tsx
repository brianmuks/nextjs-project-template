"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { theme } from "@styles/theme";
import type { InquiryStatus, PublishStatus } from "../types";

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <Stack
      direction="row"
      sx={{ flexWrap: "wrap", gap: 2, alignItems: "flex-end", justifyContent: "space-between", mb: 3 }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography component="h1" sx={{ fontFamily: theme.typography.heading, fontWeight: 700, fontSize: { xs: 28, md: 34 }, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          {title}
        </Typography>
        {description && (
          <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: 15 }}>{description}</Typography>
        )}
      </Box>
      {actions && <Stack direction="row" sx={{ gap: 1, flexWrap: "wrap" }}>{actions}</Stack>}
    </Stack>
  );
}

export function Panel({ children, sx }: { children: React.ReactNode; sx?: object }) {
  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        borderRadius: theme.borderRadius.md,
        border: `1px solid ${theme.colors.border}`,
        p: { xs: 2.5, md: 3 },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

const STATUS_STYLES: Record<PublishStatus | InquiryStatus, { label: string; bg: string; fg: string }> = {
  published: { label: "Published", bg: "#E3F2E9", fg: theme.colors.whatsappDark },
  draft: { label: "Draft", bg: theme.colors.chip, fg: theme.colors.textSubtle },
  new: { label: "New", bg: theme.colors.accentTint, fg: theme.colors.accentDark },
  replied: { label: "Replied", bg: "#E3F2E9", fg: theme.colors.whatsappDark },
  closed: { label: "Closed", bg: theme.colors.chip, fg: theme.colors.textSubtle },
};

export function StatusPill({ status }: { status: PublishStatus | InquiryStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        px: 1.25,
        py: 0.4,
        borderRadius: 999,
        bgcolor: style.bg,
        color: style.fg,
        fontSize: 12.5,
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      <Box component="span" sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "currentColor" }} />
      {style.label}
    </Box>
  );
}

export function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <Stack direction="row" role="group" aria-label={label} sx={{ gap: 0.75, flexWrap: "wrap" }}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Box
            key={option.value}
            component="button"
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            sx={{
              border: 0,
              cursor: "pointer",
              font: "inherit",
              fontSize: 14,
              fontWeight: 500,
              px: 1.75,
              minHeight: 36,
              borderRadius: 999,
              bgcolor: selected ? "primary.main" : theme.colors.chip,
              color: selected ? "common.white" : "text.primary",
              "&:focus-visible": { outline: `2px solid ${theme.colors.accent}`, outlineOffset: 2 },
            }}
          >
            {option.label}
          </Box>
        );
      })}
    </Stack>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lusaka" });
const dateTimeFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lusaka" });

export const formatAdminDate = (iso: string) => dateFormat.format(new Date(iso));
export const formatAdminDateTime = (iso: string) => dateTimeFormat.format(new Date(iso));
