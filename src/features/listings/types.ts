import { z } from "zod";

export const listingPurposes = ["sale", "rent"] as const;
export const listingCategories = [
  "house",
  "apartment",
  "commercial",
  "land",
] as const;

export const listingImageSchema = z.object({
  url: z.string().min(1),
  alt: z.string(),
});

// The site's own listing shape. Every data source (sample data now, the
// Fairworld API or WordPress later) is mapped into this before it reaches UI.
export const listingSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string(),
  description: z.string(),
  purpose: z.enum(listingPurposes),
  category: z.enum(listingCategories),
  priceZmw: z.number().nonnegative().nullable(),
  priceUsd: z.number().nonnegative().nullable(),
  // Rentals are priced per month; sales have no period.
  pricePeriod: z.enum(["month"]).nullable(),
  area: z.string().min(1),
  city: z.string().min(1),
  bedrooms: z.number().int().nonnegative().nullable(),
  bathrooms: z.number().int().nonnegative().nullable(),
  sizeSqm: z.number().positive().nullable(),
  features: z.array(z.string()),
  images: z.array(listingImageSchema),
  featured: z.boolean(),
  publishedAt: z.iso.datetime(),
});

export type Listing = z.infer<typeof listingSchema>;
export type ListingPurpose = (typeof listingPurposes)[number];
export type ListingCategory = (typeof listingCategories)[number];
