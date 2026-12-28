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

export function propertyAboutMetadata(slug: PropertySlug): Metadata {
  const content = getPropertyContent(slug);
  const about = content.aboutPage;
  return {
    title: `About | ${content.site.name}`,
    description:
      about?.banner.subtitle ??
      `Learn about ${content.site.name} — rooms, dining, and hospitality in Paradeep.`,
  };
}

export function propertyRoomsMetadata(slug: PropertySlug): Metadata {
  const content = getPropertyContent(slug);
  const rooms = content.roomsPage;
  return {
    title: `Rooms & Accommodations | ${content.site.name}`,
    description:
      rooms?.banner.subtitle ??
      `Executive, Deluxe and Club rooms at ${content.site.name} — comfortable stays in Paradeep.`,
  };
}

export function propertyDiningMetadata(slug: PropertySlug): Metadata {
  const content = getPropertyContent(slug);
  const dining = content.diningPage;
  return {
    title: `Dining | ${content.site.name}`,
    description:
      dining?.banner.subtitle ??
      `Orchid, Horizon and Dealmaker at ${content.site.name} — multi-cuisine dining in Paradeep.`,
  };
}

export function propertyDiscoverMetadata(slug: PropertySlug): Metadata {
  const content = getPropertyContent(slug);
  const discover = content.discoverPage;
  return {
    title: discover?.banner.eyebrow
      ? `${discover.banner.eyebrow} | ${content.site.name}`
      : `Discover | ${content.site.name}`,
    description:
      discover?.banner.subtitle ??
      `Coastal landmarks, beaches and excursions near ${content.site.name}.`,
  };
}

export function propertyVenuesMetadata(slug: PropertySlug): Metadata {
  const content = getPropertyContent(slug);
  const venues = content.venuesPage;
  return {
    title: `Venues & Events | ${content.site.name}`,
    description:
      venues?.banner.subtitle ??
      `Banquet hall and event spaces at ${content.site.name} — weddings, celebrations and meetings.`,
  };
}