"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import SearchIcon from "@mui/icons-material/Search";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import { parseListingSearch, toSearchQuery, type ListingSearch } from "../search";
import { listingCategories, listingPurposes } from "../types";

const PRICE_OPTIONS = [5000, 10000, 20000, 50000, 500000, 1000000, 1500000, 5000000];
const BED_OPTIONS = [1, 2, 3, 4];

type Tab = { key: string; purpose?: string; category?: string };
const HERO_TABS: Tab[] = [
  { key: "tabBuy", purpose: "sale" },
  { key: "tabRent", purpose: "rent" },
  { key: "tabCommercial", category: "commercial" },
  { key: "tabLand", category: "land" },
];

const controlSx = {
  border: 0,
  background: "transparent",
  p: "2px 0",
  font: `500 16px ${theme.typography.body}`,
  color: theme.colors.text,
  minHeight: 26,
  width: "100%",
  outline: "none",
} as const;

// A labelled cell: caption on top, borderless control below.
function Field({
  label,
  flex,
  filled,
  children,
}: {
  label: string;
  flex: string;
  filled: boolean;
  children: React.ReactNode;
}) {
  return (
    <Box
      component="label"
      sx={{
        flex,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        gap: "2px",
        px: 2,
        py: 1.25,
        bgcolor: filled ? theme.colors.surfaceMuted : theme.colors.surface,
        border: filled ? 0 : 1,
        borderColor: "divider",
        borderRadius: theme.borderRadius.sm,
        fontSize: 12,
        fontWeight: 600,
        color: theme.colors.textMuted,
        cursor: "text",
        "&:focus-within": { boxShadow: `0 0 0 2px ${theme.colors.primary}` },
      }}
    >
      {label}
      {children}
    </Box>
  );
}

type ListingSearchFormProps = {
  /** "hero" shows Buy/Rent/Commercial/Land tabs; "bar" shows every filter. */
  variant: "hero" | "bar";
  initial?: Partial<ListingSearch>;
};

// A GET form to /properties, so search works before JavaScript loads; with
// JavaScript it navigates client-side and leaves empty filters out of the URL.
export function ListingSearchForm({ variant, initial = {} }: ListingSearchFormProps) {
  const { t } = useAppTranslation();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(HERO_TABS[0]);
  const isHero = variant === "hero";
  const categoryFixedByTab = isHero && Boolean(tab.category);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const { page: _page, ...search } = parseListingSearch(data);
    router.push(`${appLinks.properties}${toSearchQuery(search)}`);
  };

  return (
    <Box
      component="form"
      role="search"
      aria-label={t("search.label")}
      action={appLinks.properties}
      method="get"
      onSubmit={onSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1,
        ...(isHero && {
          bgcolor: "background.paper",
          color: "text.primary",
          border: 1,
          borderColor: "divider",
          borderRadius: theme.borderRadius.md,
          p: 1.25,
          boxShadow: "0 24px 60px rgba(23,25,28,0.10)",
        }),
      }}
    >
      {isHero && (
        <>
          <Stack direction="row" spacing={0.5} sx={{ overflowX: "auto", scrollbarWidth: "none" }}>
            {HERO_TABS.map((item) => {
              const active = item.key === tab.key;
              return (
                <Button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTab(item)}
                  variant={active ? "contained" : "text"}
                  sx={{
                    minHeight: 40,
                    px: 2,
                    fontSize: 14,
                    whiteSpace: "nowrap",
                    color: active ? "common.white" : theme.colors.textMuted,
                  }}
                >
                  {t(`search.${item.key}`)}
                </Button>
              );
            })}
          </Stack>
          {tab.purpose && <input type="hidden" name="purpose" value={tab.purpose} />}
          {tab.category && <input type="hidden" name="category" value={tab.category} />}
        </>
      )}

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, alignItems: "stretch" }}>
        <Field label={t("search.location")} flex="2 1 200px" filled={isHero}>
          <Box
            component="input"
            type="text"
            name="q"
            placeholder={t("search.locationPlaceholder")}
            defaultValue={initial.q ?? ""}
            sx={controlSx}
          />
        </Field>
        {!isHero && (
          <Field label={t("search.purpose")} flex="1 1 150px" filled={false}>
            <Box component="select" name="purpose" defaultValue={initial.purpose ?? ""} sx={controlSx}>
              <option value="">{t("search.anyPurpose")}</option>
              {listingPurposes.map((purpose) => (
                <option key={purpose} value={purpose}>
                  {t(`purpose.${purpose}`)}
                </option>
              ))}
            </Box>
          </Field>
        )}
        {!categoryFixedByTab && (
          <Field label={t("search.type")} flex="1 1 130px" filled={isHero}>
            <Box component="select" name="category" defaultValue={initial.category ?? ""} sx={controlSx}>
              <option value="">{t("search.anyType")}</option>
              {listingCategories.map((category) => (
                <option key={category} value={category}>
                  {t(`category.${category}`)}
                </option>
              ))}
            </Box>
          </Field>
        )}
        <Field label={t("search.maxPrice")} flex="1 1 130px" filled={isHero}>
          <Box component="select" name="maxPrice" defaultValue={initial.maxPrice ?? ""} sx={controlSx}>
            <option value="">{t("search.anyPrice")}</option>
            {PRICE_OPTIONS.map((price) => (
              <option key={price} value={price}>
                {t("search.upTo", { price: price.toLocaleString("en-ZM") })}
              </option>
            ))}
          </Box>
        </Field>
        {!isHero && (
          <Field label={t("search.beds")} flex="1 1 120px" filled={isHero}>
            <Box component="select" name="beds" defaultValue={initial.beds ?? ""} sx={controlSx}>
              <option value="">{t("search.anyBeds")}</option>
              {BED_OPTIONS.map((beds) => (
                <option key={beds} value={beds}>
                  {t("search.bedsOption", { count: beds })}
                </option>
              ))}
            </Box>
          </Field>
        )}
        <Button
          type="submit"
          color="secondary"
          variant="contained"
          startIcon={<SearchIcon />}
          sx={{
            flex: "1 1 120px",
            minHeight: 60,
            minWidth: 120,
            px: 3.25,
            borderRadius: theme.borderRadius.sm,
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          {t("search.submit")}
        </Button>
      </Box>
    </Box>
  );
}
