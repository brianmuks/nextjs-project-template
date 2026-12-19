import { sampleListings } from "@features/listings/server/sample-listings";
import { sampleStories } from "@features/stories/server/sample-stories";
import type { AdminInquiry, AdminListing, AdminPost } from "./types";

// SAMPLE DATA for the admin screens. Nothing here is saved: the Supabase work
// replaces these with real queries behind the same shapes.

const DRAFT_LISTING: AdminListing = {
  id: "sample-draft-1",
  slug: "shop-to-let-kabwata",
  title: "Shop to let, Kabwata",
  summary: "A street-front shop near Kabwata market with a storeroom.",
  description: "Draft listing. Photos and price to follow.",
  purpose: "rent",
  category: "commercial",
  priceZmw: null,
  priceUsd: null,
  pricePeriod: "month",
  area: "Kabwata",
  city: "Lusaka",
  bedrooms: null,
  bathrooms: 1,
  sizeSqm: 60,
  features: ["Street front", "Storeroom", "Parking"],
  images: [],
  featured: false,
  publishedAt: "2026-12-18T09:00:00.000Z",
  status: "draft",
  updatedAt: "2026-12-18T15:20:00.000Z",
  inquiryCount: 0,
};

export const adminListings: AdminListing[] = [
  DRAFT_LISTING,
  ...sampleListings.map((listing, index) => ({
    ...listing,
    status: "published" as const,
    updatedAt: listing.publishedAt,
    inquiryCount: [6, 3, 9, 1, 0, 4, 2, 5, 0][index] ?? 0,
  })),
];

export const adminPosts: AdminPost[] = [
  {
    slug: "fairworld-masterclass-2026-highlights",
    title: "Highlights from the 2026 Real Estate Investment Masterclass",
    excerpt: "What we covered at this year's masterclass, and the questions investors asked most.",
    category: "Events",
    readingMinutes: 3,
    coverImage: null,
    body: ["Draft news item. Add the highlights and photos before publishing."],
    publishedAt: "2026-12-17T08:00:00.000Z",
    type: "news",
    status: "draft",
    updatedAt: "2026-12-18T11:05:00.000Z",
  },
  ...sampleStories.map((story) => ({
    ...story,
    type: story.category.toLowerCase().includes("news") ? ("news" as const) : ("story" as const),
    status: "published" as const,
    updatedAt: story.publishedAt,
  })),
];

export const adminInquiries: AdminInquiry[] = [
  {
    id: "inq-1",
    name: "Mutale Banda",
    whatsapp: "+260971234567",
    email: null,
    interest: "renting",
    message: "Is the Kabulonga flat still available? I'd like to view it on Saturday morning.",
    listingSlug: "three-bedroom-flat-kabulonga",
    whatsappOptIn: true,
    status: "new",
    createdAt: "2026-12-19T09:42:00.000Z",
  },
  {
    id: "inq-2",
    name: "Grace Phiri",
    whatsapp: "+447700900123",
    email: "grace@example.com",
    interest: "buying",
    message: "I'm in the UK and looking for a plot in Lusaka to build on. Budget around K 400,000.",
    listingSlug: null,
    whatsappOptIn: true,
    status: "new",
    createdAt: "2026-12-19T07:15:00.000Z",
  },
  {
    id: "inq-3",
    name: "Joseph Mwale",
    whatsapp: "+260966000111",
    email: "joseph@example.com",
    interest: "valuation",
    message: "We need a valuation of plant and machinery for a bank loan. Can you send your fees?",
    listingSlug: null,
    whatsappOptIn: false,
    status: "replied",
    createdAt: "2026-12-18T13:30:00.000Z",
  },
  {
    id: "inq-4",
    name: "Natasha Zulu",
    whatsapp: "+260955222333",
    email: null,
    interest: "buying",
    message: "Can I see more photos of the Silverest house? Is the price negotiable?",
    listingSlug: "modern-3-bedroom-house-silverest",
    whatsappOptIn: true,
    status: "replied",
    createdAt: "2026-12-17T16:05:00.000Z",
  },
  {
    id: "inq-5",
    name: "Peter Chanda",
    whatsapp: "+260977444555",
    email: null,
    interest: "selling",
    message: "I'd like to let my 2-bedroom flat in Rhodes Park. How does your management service work?",
    listingSlug: null,
    whatsappOptIn: true,
    status: "closed",
    createdAt: "2026-12-15T10:20:00.000Z",
  },
];

export const adminStats = {
  subscribers: 128,
};
