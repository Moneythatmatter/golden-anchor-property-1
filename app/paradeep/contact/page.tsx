import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyContactMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyContactMetadata("paradeep");

export default function ParadeepContactPage() {
  return (
    <PropertySubpageShell>
      <ContactPage />
    </PropertySubpageShell>
  );
}