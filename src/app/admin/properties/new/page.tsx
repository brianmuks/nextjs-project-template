import type { Metadata } from "next";
import { PropertyEditor } from "@features/admin/components/property-editor";

export const metadata: Metadata = { title: "New property" };

export default function NewProperty() {
  return <PropertyEditor />;
}
