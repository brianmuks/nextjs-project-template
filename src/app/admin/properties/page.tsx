import type { Metadata } from "next";
import { PropertiesList } from "@features/admin/components/properties-list";

export const metadata: Metadata = { title: "Properties" };

export default function AdminProperties() {
  return <PropertiesList />;
}
