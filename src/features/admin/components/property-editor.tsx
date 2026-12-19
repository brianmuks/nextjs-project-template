"use client";

import { useState } from "react";
import NextLink from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import InputAdornment from "@mui/material/InputAdornment";
import Link from "@mui/material/Link";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { appLinks } from "@config/app-links";
import { listingCategories, type ListingCategory, type ListingPurpose } from "@features/listings/types";
import { theme } from "@styles/theme";
import { adminLinks } from "../nav";
import type { AdminListing, PublishStatus } from "../types";
import { AdminPageHeader, Panel, StatusPill, formatAdminDateTime } from "./admin-ui";
import { EditorSection, FieldRow, PhotoPicker, TagInput, slugify, useSaveNotice } from "./editor-parts";

const categoryLabel: Record<ListingCategory, string> = { house: "House", apartment: "Apartment", commercial: "Commercial", land: "Land / plot" };
const numberOrEmpty = (value: number | null) => (value === null ? "" : String(value));

export function PropertyEditor({ listing }: { listing?: AdminListing }) {
  const isNew = !listing;
  const [title, setTitle] = useState(listing?.title ?? "");
  const [slug, setSlug] = useState(listing?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [purpose, setPurpose] = useState<ListingPurpose>(listing?.purpose ?? "sale");
  const [category, setCategory] = useState<ListingCategory>(listing?.category ?? "house");
  const [features, setFeatures] = useState<string[]>(listing?.features ?? []);
  const [status, setStatus] = useState<PublishStatus>(listing?.status ?? "draft");
  const [featured, setFeatured] = useState(listing?.featured ?? false);
  const { notify, notice } = useSaveNotice();
  const hasRooms = category === "house" || category === "apartment";

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    notify("Looks good. Saving switches on once the database is connected.");
  };

  return (
    <Box component="form" onSubmit={save} noValidate>
      <Link
        component={NextLink}
        href={adminLinks.properties}
        underline="hover"
        color="text.secondary"
        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: 14, mb: 1.5 }}
      >
        <ArrowBackIcon sx={{ fontSize: 16 }} aria-hidden /> Properties
      </Link>
      <AdminPageHeader
        title={isNew ? "New property" : listing.title}
        description={isNew ? "Fill in the details, add photos, then publish." : `Last updated ${formatAdminDateTime(listing.updatedAt)}`}
      />

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 1fr) 320px" }, alignItems: "start" }}>
        <Stack spacing={2}>
          <EditorSection title="Basics">
            <TextField
              label="Title"
              required
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (!slugTouched) setSlug(slugify(event.target.value));
              }}
              placeholder="e.g. Modern 3-bedroom house, Ibex Hill"
            />
            <TextField
              label="Web address"
              value={slug}
              onChange={(event) => {
                setSlugTouched(true);
                setSlug(slugify(event.target.value));
              }}
              slotProps={{ input: { startAdornment: <InputAdornment position="start">/properties/</InputAdornment> } }}
              helperText="Made from the title. Keep it short."
            />
            <TextField label="Short summary" defaultValue={listing?.summary} placeholder="One line shown on listing cards" slotProps={{ htmlInput: { maxLength: 160 } }} />
            <TextField label="Description" defaultValue={listing?.description} multiline minRows={5} />
          </EditorSection>

          <EditorSection title="Photos" hint="The first photo is the cover. Use landscape photos where you can.">
            <PhotoPicker initial={listing?.images} />
          </EditorSection>

          <EditorSection title="Type and price">
            <FieldRow>
              <TextField select label="For sale or to let" value={purpose} onChange={(event) => setPurpose(event.target.value as ListingPurpose)}>
                <MenuItem value="sale">For sale</MenuItem>
                <MenuItem value="rent">To let</MenuItem>
              </TextField>
              <TextField select label="Property type" value={category} onChange={(event) => setCategory(event.target.value as ListingCategory)}>
                {listingCategories.map((value) => (
                  <MenuItem key={value} value={value}>
                    {categoryLabel[value]}
                  </MenuItem>
                ))}
              </TextField>
            </FieldRow>
            <FieldRow>
              <TextField
                label={purpose === "rent" ? "Rent per month (ZMW)" : "Price (ZMW)"}
                type="number"
                defaultValue={numberOrEmpty(listing?.priceZmw ?? null)}
                slotProps={{ input: { startAdornment: <InputAdornment position="start">K</InputAdornment> }, htmlInput: { min: 0 } }}
              />
              <TextField
                label={purpose === "rent" ? "Or in USD per month" : "Or in USD"}
                type="number"
                defaultValue={numberOrEmpty(listing?.priceUsd ?? null)}
                slotProps={{ input: { startAdornment: <InputAdornment position="start">$</InputAdornment> }, htmlInput: { min: 0 } }}
                helperText="Leave both empty for “Price on request”"
              />
            </FieldRow>
          </EditorSection>

          <EditorSection title="Location and size">
            <FieldRow>
              <TextField label="Area or estate" defaultValue={listing?.area} placeholder="e.g. Ibex Hill" />
              <TextField label="Town" defaultValue={listing?.city ?? "Lusaka"} />
            </FieldRow>
            <FieldRow columns={3}>
              {hasRooms && <TextField label="Bedrooms" type="number" defaultValue={numberOrEmpty(listing?.bedrooms ?? null)} slotProps={{ htmlInput: { min: 0 } }} />}
              {hasRooms && <TextField label="Bathrooms" type="number" defaultValue={numberOrEmpty(listing?.bathrooms ?? null)} slotProps={{ htmlInput: { min: 0 } }} />}
              <TextField
                label="Size"
                type="number"
                defaultValue={numberOrEmpty(listing?.sizeSqm ?? null)}
                slotProps={{ input: { endAdornment: <InputAdornment position="end">m²</InputAdornment> }, htmlInput: { min: 0 } }}
              />
            </FieldRow>
            <TagInput label="Features" value={features} onChange={setFeatures} placeholder="e.g. Borehole, Solar backup" />
          </EditorSection>
        </Stack>

        <Stack spacing={2} sx={{ position: { lg: "sticky" }, top: { lg: 24 } }}>
          <Panel>
            <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: 17 }}>
                Publishing
              </Typography>
              <StatusPill status={status} />
            </Stack>
            <TextField select fullWidth label="Status" value={status} onChange={(event) => setStatus(event.target.value as PublishStatus)}
              helperText={status === "published" ? "Live on the website" : "Only admins can see it"}
            >
              <MenuItem value="draft">Draft</MenuItem>
              <MenuItem value="published">Published</MenuItem>
            </TextField>
            <FormControlLabel
              sx={{ mt: 1.5, mx: 0, gap: 1 }}
              control={<Switch checked={featured} onChange={(event) => setFeatured(event.target.checked)} />}
              label={
                <Box>
                  <Typography sx={{ fontSize: 15, fontWeight: 500 }}>Feature on the homepage</Typography>
                  <Typography sx={{ fontSize: 13, color: "text.secondary" }}>Shown in “Featured this week”</Typography>
                </Box>
              }
            />
            <Stack spacing={1} sx={{ mt: 2.5 }}>
              <Button type="submit" variant="contained" size="large" fullWidth>
                {status === "published" ? "Save and publish" : "Save draft"}
              </Button>
              {!isNew && (
                <Button
                  component={NextLink}
                  href={appLinks.property(listing.slug)}
                  target="_blank"
                  variant="outlined"
                  color="inherit"
                  fullWidth
                  endIcon={<NorthEastIcon sx={{ fontSize: 16 }} />}
                >
                  View on website
                </Button>
              )}
            </Stack>
          </Panel>
          {!isNew && (
            <Panel>
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: 17 }}>
                Activity
              </Typography>
              <Box component="dl" sx={{ m: 0, mt: 1.5, display: "grid", gridTemplateColumns: "1fr auto", rowGap: 1, fontSize: 14, "& dt": { color: "text.secondary" }, "& dd": { m: 0, fontWeight: 600 } }}>
                <dt>Inquiries</dt>
                <dd>{listing.inquiryCount}</dd>
                <dt>Reference</dt>
                <dd>{listing.id}</dd>
              </Box>
              <Button
                color="error"
                sx={{ mt: 2, px: 0, color: theme.colors.danger }}
                onClick={() => notify("Deleting switches on once the database is connected.")}
              >
                Delete property
              </Button>
            </Panel>
          )}
        </Stack>
      </Box>
      {notice}
    </Box>
  );
}
