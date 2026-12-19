import type { Metadata } from "next";
import { InquiriesView } from "@features/admin/components/inquiries-view";

export const metadata: Metadata = { title: "Inquiries" };

export default function AdminInquiries() {
  return <InquiriesView />;
}
