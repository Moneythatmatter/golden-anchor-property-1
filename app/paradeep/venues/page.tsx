import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyVenuesMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyVenuesMetadata("paradeep");

export default function ParadeepVenuesPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="venues" />
    </PropertySubpageShell>
  );
}