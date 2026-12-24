import type { Metadata } from "next";
import { getPropertyContent, type PropertySlug } from "@/lib/properties";

/** Sync metadata for static property slugs (safe with cacheComponents / PPR). */
export function propertyMetadata(slug: PropertySlug): Metadata {
  const { site } = getPropertyContent(slug);
  return {
    title: `${site.name} | Golden Anchor`,
    description: `Rooms, dining, and events at ${site.name} — maritime hospitality on Odisha's coast.`,
  };
}

export function propertyContactMetadata(slug: PropertySlug): Metadata {
  const { site } = getPropertyContent(slug);
  return {
    title: `Contact | ${site.name}`,
    description: `Contact ${site.name} for bookings, events, and enquiries.`,
  };
}