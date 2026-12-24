export const PROPERTY_SLUGS = ["paradeep", "dhamara"] as const;
export type PropertySlug = (typeof PROPERTY_SLUGS)[number];

export type PropertyListItem = {
  slug: PropertySlug;
  name: string;
  shortName: string;
  location: string;
  tagline: string;
  image: string;
  imageAlt: string;
};

export type PropertyRoom = {
  id: string;
  label: string;
  name: string;
  price: string;
  extra?: string;
  description: string;
  amenities: readonly string[];
  image: string;
  imageAlt: string;
};

export type PropertyContent = {
  slug: PropertySlug;
  site: {
    name: string;
    tagline: string;
    phone: string;
    email: string;
    address: string;
  };
  navLinks: readonly { href: string; label: string }[];
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    stats: readonly { value: string; label: string }[];
    primaryCta: string;
    secondaryCta: string;
    image?: string;
    imageAlt?: string;
  };
  features: readonly {
    title: string;
    description: string;
    stat: string;
    statLabel: string;
    icon: "bed" | "dining" | "venue" | "pool" | "bar";
  }[];
  rooms: {
    layout: "tabs" | "stacked";
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    list: readonly PropertyRoom[];
    ctaLabel: string;
  };
  roomAmenities: readonly string[];
  dining: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    meta?: string;
    ctaLabel: string;
    image?: string;
  };
  venues: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    meta?: string;
    ctaLabel: string;
    imageBadge?: string;
  };
  location: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    perksTitle?: string;
  };
  distances: readonly { place: string; distance: string }[];
  heritage: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    items: readonly {
      tag: string;
      title: string;
      distance?: string;
      text: string;
    }[];
  };
  testimonials: readonly {
    quote: string;
    name: string;
    context: string;
  }[];
  perks: readonly string[];
  about: {
    intro: string;
    second: string;
    quote?: { text: string; author: string };
    promise: {
      eyebrow: string;
      title: string;
      titleAccent: string;
      body: string;
      highlights: readonly string[];
    };
  };
  ctaBanner: {
    title: string;
    titleAccent?: string;
    line1: string;
    line2?: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export function isPropertySlug(value: string): value is PropertySlug {
  return (PROPERTY_SLUGS as readonly string[]).includes(value);
}