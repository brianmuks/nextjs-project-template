import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyEditor } from "@features/admin/components/property-editor";
import { adminListings } from "@features/admin/sample-data";

type Props = { params: Promise<{ id: string }> };

const findListing = (id: string) => adminListings.find((listing) => listing.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = findListing((await params).id);
  return { title: listing ? `Edit ${listing.title}` : "Property" };
}

export default async function EditProperty({ params }: Props) {
  const listing = findListing((await params).id);
  if (!listing) notFound();
  return <PropertyEditor listing={listing} />;
}
