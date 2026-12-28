import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyDiningMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyDiningMetadata("paradeep");

export default function ParadeepDiningPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="dining" />
    </PropertySubpageShell>
  );
}