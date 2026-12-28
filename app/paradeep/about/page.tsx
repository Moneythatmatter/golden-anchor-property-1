import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyAboutMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyAboutMetadata("paradeep");

export default function ParadeepAboutPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="about" />
    </PropertySubpageShell>
  );
}