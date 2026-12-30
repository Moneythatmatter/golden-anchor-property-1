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
    /** Property navbar logo; falls back to shared group logo when omitted. */
    logo?: {
      src: string;
      alt: string;
      width: number;
      height: number;
      /** Visual scale for navbar (e.g. artwork has extra PNG padding). Default 1. */
      headerScale?: number;
    };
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
    /** Background loop (e.g. property home hero). When set, image overlays are omitted. */
    video?: string;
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
    imageAlt?: string;
  };
  venues: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    meta?: string;
    ctaLabel: string;
    imageBadge?: string;
    image?: string;
    imageAlt?: string;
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
  aboutPage?: PropertyAboutPageContent;
  roomsPage?: PropertyRoomsPageContent;
  diningPage?: PropertyDiningPageContent;
  venuesPage?: PropertyVenuesPageContent;
  discoverPage?: PropertyDiscoverPageContent;
  ctaBanner: {
    title: string;
    titleAccent?: string;
    line1: string;
    line2?: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export type PropertyAboutPageContent = {
  banner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    image?: string;
    imageAlt?: string;
  };
  story: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    paragraphs: readonly string[];
  };
  facts: {
    eyebrow: string;
    title: string;
    rows: readonly { feature: string; details: string }[];
  };
  philosophy: {
    eyebrow: string;
    title: string;
    intro: string;
    pillars: readonly { title: string; description: string }[];
  };
  location: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  cta: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    contact?: {
      phone: string;
      email: string;
    };
  };
};

export type PropertyRoomsPageRoom = {
  id: string;
  tagline: string;
  name: string;
  bedType: string;
  occupancy: string;
  tariff: string;
  tariffNote?: string;
  description: string;
  features: readonly string[];
  included: readonly string[];
  image: string;
  imageAlt: string;
};

export type PropertyRoomsPageContent = {
  banner: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    body: string;
  };
  rooms: readonly PropertyRoomsPageRoom[];
  facilities: {
    eyebrow: string;
    title: string;
    intro: string;
    groups: readonly { title: string; items: readonly string[] }[];
    footnote: string;
  };
  reserve: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    subtitle: string;
    line2?: string;
    primaryCta: string;
    secondaryCta: string;
    contactHeading: string;
    contact: {
      reservationsLabel: string;
      phone: string;
      emailLabel: string;
      email: string;
      locationLabel: string;
      addressLines: readonly string[];
    };
    footerLinks: readonly { href: string; label: string }[];
  };
};

export type PropertyDiningVenue = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  cuisines?: string;
  cta: string;
  ctaHref?: "contact" | "bar";
  image: string;
  imageAlt: string;
};

export type PropertyDiningPageContent = {
  banner: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  restaurants: {
    eyebrow: string;
    title: string;
    list: readonly PropertyDiningVenue[];
  };
  bar?: {
    eyebrow: string;
    name: string;
    description: string;
    cta: string;
    image: string;
    imageAlt: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    intro: string;
    images: readonly { src: string; alt: string }[];
  };
  reserve: {
    eyebrow: string;
    title: string;
    subtitle: string;
    contact: {
      phoneLabel: string;
      phone: string;
      emailLabel: string;
      email: string;
      locationLabel: string;
      address: string;
    };
  };
};

export type PropertyVenueSpace = {
  id: string;
  eyebrow: string;
  title: string;
  capacity: string;
  description: string;
  idealFor: readonly string[];
  highlights?: readonly string[];
  cta: string;
  image: string;
  imageAlt: string;
};

export type PropertyVenuesPageContent = {
  banner: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    body: string;
  };
  spaces: readonly PropertyVenueSpace[];
  gallery: {
    eyebrow: string;
    title: string;
    intro: string;
    images: readonly { src: string; alt: string }[];
  };
  plan: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    contact: {
      phoneLabel: string;
      phone: string;
      emailLabel: string;
      email: string;
      locationLabel: string;
      address: string;
    };
  };
};

export type PropertyDiscoverAttraction = {
  id: string;
  eyebrow: string;
  title: string;
  distance: string;
  description: string;
  highlights: readonly string[];
  image?: string;
  imageAlt?: string;
};

export type PropertyDiscoverExcursion = {
  id: string;
  title: string;
  description: string;
  highlights: readonly string[];
  image?: string;
  imageAlt?: string;
};

export type PropertyDiscoverExperience = {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

export type PropertyDiscoverPageContent = {
  banner: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  character: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    facts: readonly { label: string; value: string }[];
  };
  mustVisit: {
    eyebrow: string;
    title: string;
    attractions: readonly PropertyDiscoverAttraction[];
  };
  excursions: {
    eyebrow: string;
    title: string;
    items: readonly PropertyDiscoverExcursion[];
    disclaimer: string;
  };
  experiences: {
    eyebrow: string;
    title: string;
    items: readonly PropertyDiscoverExperience[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    intro: string;
    categories: readonly string[];
    images: readonly { src: string; alt: string; category: string }[];
  };
  stay: {
    title: string;
    body: string;
    phone: string;
    email: string;
    addressLines: readonly string[];
  };
};

export function isPropertySlug(value: string): value is PropertySlug {
  return (PROPERTY_SLUGS as readonly string[]).includes(value);
}