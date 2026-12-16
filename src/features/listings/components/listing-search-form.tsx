"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { theme } from "@styles/theme";
import { parseListingSearch, toSearchQuery, type ListingSearch } from "../search";
import { listingCategories, listingPurposes } from "../types";

const PRICE_OPTIONS = [5000, 10000, 20000, 50000, 500000, 1000000, 2000000, 5000000];
const BED_OPTIONS = [1, 2, 3, 4];

type Tab = { key: string; purpose?: string; category?: string };
const HERO_TABS: Tab[] = [
  { key: "tabBuy", purpose: "sale" },
  { key: "tabRent", purpose: "rent" },
  { key: "tabCommercial", category: "commercial" },
  { key: "tabLand", category: "land" },
];

type ListingSearchFormProps = {
  /** "hero" shows Buy/Rent/Commercial/Plots tabs; "bar" shows every filter. */
  variant: "hero" | "bar";
  initial?: Partial<ListingSearch>;
};

// A GET form to /properties, so search works before JavaScript loads; with
// JavaScript it navigates client-side and leaves empty filters out of the URL.
export function ListingSearchForm({ variant, initial = {} }: ListingSearchFormProps) {
  const { t } = useAppTranslation();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(HERO_TABS[0]);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<
      string,
      string
    >;
    const { page: _page, ...search } = parseListingSearch(data);
    router.push(`${appLinks.properties}${toSearchQuery(search)}`);
  };

  const isHero = variant === "hero";
  const fieldSx = {
    "& .MuiInputBase-root": { bgcolor: isHero ? theme.colors.background : "background.paper" },
    ...(isHero && { "& .MuiOutlinedInput-notchedOutline": { borderColor: "transparent" } }),
  };
  const categoryFixedByTab = isHero && Boolean(tab.category);

  return (
    <Box
      component="form"
      role="search"
      aria-label={t("search.label")}
      action={appLinks.properties}
      method="get"
      onSubmit={onSubmit}
      sx={
        isHero
          ? {
              bgcolor: "background.paper",
              color: "text.primary",
              borderRadius: { xs: theme.borderRadius.md, md: "28px" },
              p: 1.25,
              maxWidth: 1040,
              boxShadow: theme.shadows.md,
            }
          : {}
      }
    >
      {isHero && (
        <>
          <Stack direction="row" spacing={0.5} sx={{ p: 0.5, pb: 1, overflowX: "auto" }}>
            {HERO_TABS.map((item) => {
              const active = item.key === tab.key;
              return (
                <Button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTab(item)}
                  variant={active ? "contained" : "text"}
                  size="small"
                  sx={{
                    minHeight: 38,
                    px: 2.25,
                    whiteSpace: "nowrap",
                    color: active ? "common.white" : theme.colors.textSubtle,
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

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))",
          gap: 1,
          alignItems: "end",
          p: isHero ? 0.5 : 0,
        }}
      >
        <TextField
          name="q"
          label={t("search.location")}
          placeholder={t("search.locationPlaceholder")}
          defaultValue={initial.q ?? ""}
          sx={fieldSx}
        />
        {!isHero && (
          <TextField
            select
            name="purpose"
            label={t("search.purpose")}
            defaultValue={initial.purpose ?? ""}
            slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            sx={fieldSx}
          >
            <option value="">{t("search.anyPurpose")}</option>
            {listingPurposes.map((purpose) => (
              <option key={purpose} value={purpose}>
                {t(`purpose.${purpose}`)}
              </option>
            ))}
          </TextField>
        )}
        {!categoryFixedByTab && (
          <TextField
            select
            name="category"
            label={t("search.type")}
            defaultValue={initial.category ?? ""}
            slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            sx={fieldSx}
          >
            <option value="">{t("search.anyType")}</option>
            {listingCategories.map((category) => (
              <option key={category} value={category}>
                {t(`category.${category}`)}
              </option>
            ))}
          </TextField>
        )}
        <TextField
          select
          name="maxPrice"
          label={t("search.maxPrice")}
          defaultValue={initial.maxPrice ?? ""}
          slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
          sx={fieldSx}
        >
          <option value="">{t("search.anyPrice")}</option>
          {PRICE_OPTIONS.map((price) => (
            <option key={price} value={price}>
              K {price.toLocaleString("en-ZM")}
            </option>
          ))}
        </TextField>
        {tab.category !== "land" && (
          <TextField
            select
            name="beds"
            label={t("search.beds")}
            defaultValue={initial.beds ?? ""}
            slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            sx={fieldSx}
          >
            <option value="">{t("search.anyBeds")}</option>
            {BED_OPTIONS.map((beds) => (
              <option key={beds} value={beds}>
                {t("search.bedsOption", { count: beds })}
              </option>
            ))}
          </TextField>
        )}
        <Button
          type="submit"
          color="secondary"
          variant="contained"
          size="large"
          startIcon={<SearchIcon />}
          sx={{ minHeight: 56, fontWeight: 700, borderRadius: { xs: 999, md: "18px" } }}
        >
          {t("search.submit")}
        </Button>
      </Box>
    </Box>
  );
}
