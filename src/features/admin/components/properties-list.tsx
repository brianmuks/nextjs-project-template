"use client";

import { useMemo, useState } from "react";
import NextLink from "next/link";
import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import SearchIcon from "@mui/icons-material/Search";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { ButtonLink } from "@components/ui/button-link";
import { formatPrice } from "@features/listings/format";
import { theme } from "@styles/theme";
import { adminLinks } from "../nav";
import { adminListings } from "../sample-data";
import type { AdminListing } from "../types";
import { AdminPageHeader, FilterChips, Panel, StatusPill, formatAdminDate } from "./admin-ui";

type StatusFilter = "all" | "published" | "draft";
type PurposeFilter = "all" | "sale" | "rent";

const categoryLabel = { house: "House", apartment: "Apartment", commercial: "Commercial", land: "Land" } as const;

function Thumb({ listing }: { listing: AdminListing }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: 56,
        height: 44,
        flex: "0 0 56px",
        borderRadius: "12px",
        bgcolor: theme.colors.imagePlaceholder,
        display: "grid",
        placeItems: "center",
        color: theme.colors.textMuted,
        backgroundImage: listing.images[0] ? `url(${listing.images[0].url})` : undefined,
        backgroundSize: "cover",
      }}
    >
      {!listing.images[0] && <PhotoCameraOutlinedIcon sx={{ fontSize: 18 }} />}
    </Box>
  );
}

function TitleCell({ listing }: { listing: AdminListing }) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", minWidth: 0 }}>
      <Thumb listing={listing} />
      <Box sx={{ minWidth: 0 }}>
        <Link
          component={NextLink}
          href={adminLinks.property(listing.id)}
          underline="hover"
          color="text.primary"
          sx={{ fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 0.5 }}
        >
          {listing.title}
          {listing.featured && <StarRoundedIcon titleAccess="Featured" sx={{ fontSize: 16, color: theme.colors.accent }} />}
        </Link>
        <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
          {listing.area}, {listing.city}
        </Typography>
      </Box>
    </Stack>
  );
}

export function PropertiesList() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [purpose, setPurpose] = useState<PurposeFilter>("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return adminListings.filter(
      (listing) =>
        (status === "all" || listing.status === status) &&
        (purpose === "all" || listing.purpose === purpose) &&
        (!q || `${listing.title} ${listing.area} ${listing.city}`.toLowerCase().includes(q)),
    );
  }, [query, status, purpose]);

  return (
    <>
      <AdminPageHeader
        title="Properties"
        description={`${adminListings.length} listings. Published ones show on the website.`}
        actions={
          <ButtonLink href={adminLinks.newProperty} startIcon={<AddIcon />}>
            New property
          </ButtonLink>
        }
      />

      <Stack direction="row" sx={{ gap: 1.5, flexWrap: "wrap", alignItems: "center", mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search by title or area"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          slotProps={{
            htmlInput: { "aria-label": "Search properties" },
            input: { startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 20 }} /></InputAdornment> },
          }}
          sx={{ flex: "1 1 260px", maxWidth: { sm: 360 } }}
        />
        <FilterChips
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            { value: "all", label: "All" },
            { value: "published", label: "Published" },
            { value: "draft", label: "Drafts" },
          ]}
        />
        <FilterChips
          label="For sale or to let"
          value={purpose}
          onChange={setPurpose}
          options={[
            { value: "all", label: "Sale & rent" },
            { value: "sale", label: "For sale" },
            { value: "rent", label: "To let" },
          ]}
        />
      </Stack>

      {rows.length === 0 ? (
        <Panel>
          <Typography color="text.secondary">No properties match these filters.</Typography>
        </Panel>
      ) : (
        <>
          {/* Tablet and desktop: table */}
          <Panel sx={{ p: "0 !important", display: { xs: "none", md: "block" }, overflowX: "auto" }}>
            <Table sx={{ "& th": { color: "text.secondary", fontSize: 13, fontWeight: 600 }, "& td, & th": { borderColor: theme.colors.border } }}>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Inquiries</TableCell>
                  <TableCell>Updated</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((listing) => (
                  <TableRow key={listing.id} hover>
                    <TableCell sx={{ maxWidth: 380 }}>
                      <TitleCell listing={listing} />
                    </TableCell>
                    <TableCell sx={{ whiteSpace: "nowrap" }}>
                      {categoryLabel[listing.category]} · {listing.purpose === "sale" ? "Sale" : "Rent"}
                    </TableCell>
                    <TableCell sx={{ whiteSpace: "nowrap" }}>{formatPrice(listing) ?? "On request"}</TableCell>
                    <TableCell>
                      <StatusPill status={listing.status} />
                    </TableCell>
                    <TableCell align="right">{listing.inquiryCount}</TableCell>
                    <TableCell sx={{ whiteSpace: "nowrap", color: "text.secondary" }}>{formatAdminDate(listing.updatedAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Panel>

          {/* Phones: cards */}
          <Stack spacing={1.5} sx={{ display: { xs: "flex", md: "none" } }}>
            {rows.map((listing) => (
              <Panel key={listing.id} sx={{ p: 2 }}>
                <TitleCell listing={listing} />
                <Stack direction="row" sx={{ mt: 1.5, gap: 1, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{formatPrice(listing) ?? "Price on request"}</Typography>
                  <StatusPill status={listing.status} />
                </Stack>
              </Panel>
            ))}
          </Stack>
        </>
      )}
    </>
  );
}
