import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyDiscoverMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyDiscoverMetadata("dhamara");

export default function DhamaraDiscoverPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="discover" />
    </PropertySubpageShell>
  );
}