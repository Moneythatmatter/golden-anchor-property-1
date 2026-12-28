import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyVenuesMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyVenuesMetadata("dhamara");

export default function DhamaraVenuesPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="venues" />
    </PropertySubpageShell>
  );
}