"use client";

import Box from "@mui/material/Box";
import type { Listing } from "../types";
import { ListingCard } from "./listing-card";

export function ListingGrid({
  listings,
  headingLevel,
}: {
  listings: Listing[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
        gap: 3,
      }}
    >
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} headingLevel={headingLevel} />
      ))}
    </Box>
  );
}
