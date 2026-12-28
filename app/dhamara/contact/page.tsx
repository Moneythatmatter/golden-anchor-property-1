import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyContactMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyContactMetadata("dhamara");

export default function DhamaraContactPage() {
  return (
    <PropertySubpageShell>
      <ContactPage />
    </PropertySubpageShell>
  );
}