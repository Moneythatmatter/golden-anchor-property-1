import type { Metadata } from "next";
import { PropertySubpageView } from "@/components/property/PropertySubpageView";
import { PropertySubpageShell } from "@/components/PropertySubpageShell";
import { propertyRoomsMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyRoomsMetadata("dhamara");

export default function DhamaraRoomsPage() {
  return (
    <PropertySubpageShell>
      <PropertySubpageView variant="rooms" />
    </PropertySubpageShell>
  );
}