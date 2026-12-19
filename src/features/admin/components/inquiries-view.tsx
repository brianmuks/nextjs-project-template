"use client";

import { useState } from "react";
import NextLink from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { appLinks } from "@config/app-links";
import { theme } from "@styles/theme";
import { adminInquiries, adminListings } from "../sample-data";
import type { AdminInquiry, InquiryStatus } from "../types";
import { AdminPageHeader, FilterChips, Panel, StatusPill, formatAdminDateTime } from "./admin-ui";
import { useSaveNotice } from "./editor-parts";

const interestLabel = { buying: "Wants to buy", renting: "Wants to rent", selling: "Wants to sell or let", valuation: "Needs a valuation" } as const;

// Approved WhatsApp message templates. The real list comes from Meta once the
// business number is set up; these show how replies will work.
const TEMPLATES = [
  { id: "inquiry_received", label: "Thanks, we're on it" },
  { id: "viewing_times", label: "Offer viewing times" },
  { id: "more_details", label: "Ask for budget and area" },
];

function InquiryDetail({ inquiry, onBack }: { inquiry: AdminInquiry; onBack: () => void }) {
  const [status, setStatus] = useState<InquiryStatus>(inquiry.status);
  const { notify, notice } = useSaveNotice();
  const listing = adminListings.find((item) => item.slug === inquiry.listingSlug);

  return (
    <Panel>
      <Button onClick={onBack} startIcon={<ArrowBackIcon />} color="inherit" sx={{ display: { lg: "none" }, mb: 1.5, px: 0 }}>
        All inquiries
      </Button>
      <Stack direction="row" sx={{ gap: 1.5, flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between" }}>
        <Box>
          <Typography component="h2" sx={{ fontFamily: theme.typography.heading, fontSize: 24, fontWeight: 700 }}>
            {inquiry.name}
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            {interestLabel[inquiry.interest]} · {formatAdminDateTime(inquiry.createdAt)}
          </Typography>
        </Box>
        <TextField
          select
          size="small"
          label="Status"
          value={status}
          onChange={(event) => setStatus(event.target.value as InquiryStatus)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="new">New</MenuItem>
          <MenuItem value="replied">Replied</MenuItem>
          <MenuItem value="closed">Closed</MenuItem>
        </TextField>
      </Stack>

      <Box
        component="dl"
        sx={{ m: 0, mt: 2.5, display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "140px 1fr" }, rowGap: { xs: 0.25, sm: 1.25 }, fontSize: 15, "& dt": { color: "text.secondary", mt: { xs: 1, sm: 0 } }, "& dd": { m: 0 } }}
      >
        <dt>WhatsApp</dt>
        <dd>
          {inquiry.whatsapp}
          {!inquiry.whatsappOptIn && (
            <Typography component="span" sx={{ ml: 1, fontSize: 13, color: theme.colors.accentDark }}>
              Did not opt in to WhatsApp replies
            </Typography>
          )}
        </dd>
        <dt>Email</dt>
        <dd>{inquiry.email ?? "Not given"}</dd>
        <dt>Property</dt>
        <dd>
          {listing ? (
            <Link component={NextLink} href={appLinks.property(listing.slug)} target="_blank" underline="hover">
              {listing.title}
            </Link>
          ) : (
            "General inquiry"
          )}
        </dd>
      </Box>

      <Box sx={{ mt: 2.5, p: 2, borderRadius: theme.borderRadius.sm, bgcolor: theme.colors.surfaceMuted, fontSize: 15, lineHeight: 1.6 }}>
        {inquiry.message}
      </Box>

      <Typography component="h3" sx={{ mt: 3, mb: 1, fontWeight: 700, fontSize: 15 }}>
        Reply on WhatsApp
      </Typography>
      <Stack direction="row" sx={{ gap: 1, flexWrap: "wrap" }}>
        {TEMPLATES.map((template) => (
          <Button
            key={template.id}
            variant="outlined"
            color="inherit"
            size="small"
            disabled={!inquiry.whatsappOptIn}
            onClick={() => {
              setStatus("replied");
              notify(`“${template.label}” will send once WhatsApp is connected.`);
            }}
          >
            {template.label}
          </Button>
        ))}
      </Stack>
      <Button
        component="a"
        href={`https://wa.me/${inquiry.whatsapp.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        variant="contained"
        color="whatsapp"
        startIcon={<WhatsAppIcon />}
        sx={{ mt: 2 }}
      >
        Open chat in WhatsApp
      </Button>
      {notice}
    </Panel>
  );
}

export function InquiriesView() {
  const [filter, setFilter] = useState<"all" | InquiryStatus>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const rows = adminInquiries.filter((inquiry) => filter === "all" || inquiry.status === filter);
  const selected = adminInquiries.find((inquiry) => inquiry.id === selectedId) ?? null;
  // Desktop always shows a detail pane; phones show it only after a tap.
  const detail = selected ?? rows[0] ?? null;

  return (
    <>
      <AdminPageHeader title="Inquiries" description="Messages from the website's contact and property forms." />
      <Box sx={{ mb: 2 }}>
        <FilterChips
          label="Status"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All" },
            { value: "new", label: "New" },
            { value: "replied", label: "Replied" },
            { value: "closed", label: "Closed" },
          ]}
        />
      </Box>
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 1fr) minmax(0, 1.25fr)" }, alignItems: "start" }}>
        <Panel sx={{ p: "0 !important", display: { xs: selected ? "none" : "block", lg: "block" } }}>
          {rows.length === 0 && (
            <Typography sx={{ p: 3 }} color="text.secondary">
              Nothing here.
            </Typography>
          )}
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
            {rows.map((inquiry, index) => {
              const active = detail?.id === inquiry.id;
              return (
                <Box component="li" key={inquiry.id} sx={{ borderTop: index ? `1px solid ${theme.colors.border}` : 0 }}>
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setSelectedId(inquiry.id)}
                    aria-current={active ? "true" : undefined}
                    sx={{
                      all: "unset",
                      boxSizing: "border-box",
                      cursor: "pointer",
                      display: "block",
                      width: "100%",
                      px: 2.5,
                      py: 2,
                      bgcolor: { lg: active ? theme.colors.surfaceMuted : "transparent" },
                      "&:hover": { bgcolor: theme.colors.surfaceMuted },
                      "&:focus-visible": { outline: `2px solid ${theme.colors.accent}`, outlineOffset: -2 },
                    }}
                  >
                    <Stack direction="row" sx={{ gap: 1, alignItems: "center", justifyContent: "space-between" }}>
                      <Typography sx={{ fontWeight: 600 }}>{inquiry.name}</Typography>
                      <StatusPill status={inquiry.status} />
                    </Stack>
                    <Typography sx={{ fontSize: 13, color: "text.secondary", mt: 0.25 }}>
                      {interestLabel[inquiry.interest]} · {formatAdminDateTime(inquiry.createdAt)}
                    </Typography>
                    <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {inquiry.message}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Panel>
        {detail && (
          <Box sx={{ display: { xs: selected ? "block" : "none", lg: "block" }, position: { lg: "sticky" }, top: { lg: 24 } }}>
            <InquiryDetail key={detail.id} inquiry={detail} onBack={() => setSelectedId(null)} />
          </Box>
        )}
      </Box>
    </>
  );
}
