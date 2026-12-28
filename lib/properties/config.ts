import { dhamaraContent } from "./dhamara-content";
import { paradeepContent } from "./paradeep-content";
import type { PropertyContent, PropertyListItem, PropertySlug } from "./types";

const configs: Record<PropertySlug, PropertyContent> = {
  paradeep: paradeepContent,
  dhamara: dhamaraContent,
};

export const propertyList: PropertyListItem[] = [
  {
    slug: "paradeep",
    name: "Hotel Golden Anchor, Paradeep",
    shortName: "Paradeep",
    location: "Jagatsinghpur",
    tagline: "Spirit of the sea",
    image: "/images/hero-pool.jpg",
    imageAlt: "Golden Anchor Paradeep — coastal hospitality at dusk",
  },
  {
    slug: "dhamara",
    name: "Hotel Golden Anchor, Dhamara",
    shortName: "Dhamara",
    location: "Bhadrak",
    tagline: "A legacy to every port",
    image: "/images/hero-burgundy.jpg",
    imageAlt: "Golden Anchor Dhamara — serene coastal setting",
  },
];

export function getPropertyContent(slug: PropertySlug): PropertyContent {
  return configs[slug];
}