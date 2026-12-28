import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyAboutMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyAboutMetadata("dhamara");

export default function DhamaraAboutPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="about" />
    </PropertySubpageShell>
  );
}