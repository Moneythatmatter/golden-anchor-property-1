import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyDiningMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyDiningMetadata("dhamara");

export default function DhamaraDiningPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="dining" />
    </PropertySubpageShell>
  );
}