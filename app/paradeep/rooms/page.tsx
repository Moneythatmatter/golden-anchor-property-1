import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyRoomsMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyRoomsMetadata("paradeep");

export default function ParadeepRoomsPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="rooms" />
    </PropertySubpageShell>
  );
}