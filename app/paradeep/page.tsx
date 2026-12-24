import type { Metadata } from "next";
import { HomeMotion } from "@/components/motion/HomeMotion";
import { propertyMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyMetadata("paradeep");

export default function ParadeepHomePage() {
  return <HomeMotion />;
}