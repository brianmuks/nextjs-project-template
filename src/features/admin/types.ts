import type { Listing } from "@features/listings/types";
import type { Story } from "@features/stories/types";
import type { InquiryInterest } from "@features/inquiries/schema";

export type PublishStatus = "published" | "draft";

/** A listing as the admin sees it: the public listing plus CMS fields. */
export type AdminListing = Listing & {
  status: PublishStatus;
  updatedAt: string;
  inquiryCount: number;
};

export const postTypes = ["story", "news"] as const;
export type PostType = (typeof postTypes)[number];

/** A blog story or news item, with CMS fields. */
export type AdminPost = Story & {
  type: PostType;
  status: PublishStatus;
  updatedAt: string;
};

export type InquiryStatus = "new" | "replied" | "closed";

export type AdminInquiry = {
  id: string;
  name: string;
  whatsapp: string;
  email: string | null;
  interest: InquiryInterest;
  message: string;
  listingSlug: string | null;
  whatsappOptIn: boolean;
  status: InquiryStatus;
  createdAt: string;
};
