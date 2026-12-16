"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { ButtonLink } from "@components/ui/button-link";
import { Container } from "@components/ui/container";
import { appLinks } from "@config/app-links";
import { useAppTranslation } from "@hooks/use-app-translation";
import { whatsAppHref } from "@lib/whatsapp-link";
import { theme } from "@styles/theme";
import { toSearchQuery, type ListingSearch } from "../search";
import type { Listing } from "../types";
import { ListingGrid } from "./listing-grid";
import { ListingSearchForm } from "./listing-search-form";

type ListingResultsProps = {
  search: ListingSearch;
  items: Listing[];
  total: number;
  page: number;
  pageCount: number;
};

export function ListingResults({ search, items, total, page, pageCount }: ListingResultsProps) {
  const { t } = useAppTranslation();
  const pageHref = (target: number) =>
    `${appLinks.properties}${toSearchQuery({ ...search, page: target })}`;

  return (
    <Container sx={{ py: "clamp(32px, 5vw, 56px)" }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="h1" sx={{ fontSize: "clamp(36px, 4.4vw, 60px)", lineHeight: 1 }}>
          {t("results.title")}
        </Typography>
        <Typography color="text.secondary" role="status">
          {t("results.count", { count: total })}
        </Typography>
      </Stack>

      {/* key resets the uncontrolled fields when the URL changes. */}
      <Box sx={{ mb: 4 }} key={toSearchQuery(search)}>
        <ListingSearchForm variant="bar" initial={search} />
      </Box>

      {items.length ? (
        <ListingGrid listings={items} headingLevel="h2" />
      ) : (
        <Stack
          spacing={2}
          sx={{
            alignItems: "flex-start",
            p: 4,
            bgcolor: "background.paper",
            borderRadius: theme.borderRadius.md,
          }}
        >
          <Typography variant="h2" sx={{ fontSize: 22 }}>
            {t("results.empty")}
          </Typography>
          <Typography color="text.secondary">{t("results.emptyHint")}</Typography>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
            <ButtonLink href={appLinks.properties} variant="outlined">
              {t("search.clear")}
            </ButtonLink>
            <ButtonLink
              href={whatsAppHref(t("whatsapp.generalMessage"))}
              external
              color="whatsapp"
              startIcon={<WhatsAppIcon />}
            >
              {t("whatsapp.chat")}
            </ButtonLink>
          </Stack>
        </Stack>
      )}

      {pageCount > 1 && (
        <Stack
          component="nav"
          aria-label={t("results.pagination")}
          direction="row"
          spacing={2}
          sx={{ mt: 5, justifyContent: "center", alignItems: "center" }}
        >
          {page > 1 && (
            <ButtonLink href={pageHref(page - 1)} variant="outlined" rel="prev">
              {t("results.previous")}
            </ButtonLink>
          )}
          <Typography color="text.secondary">
            {t("results.page", { page, pageCount })}
          </Typography>
          {page < pageCount && (
            <ButtonLink href={pageHref(page + 1)} variant="outlined" rel="next">
              {t("results.next")}
            </ButtonLink>
          )}
        </Stack>
      )}
    </Container>
  );
}
