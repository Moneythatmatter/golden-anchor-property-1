import {
  features,
  perks,
  propertyTestimonials,
  roomAmenities,
  roomTypes,
} from "@/lib/property-shared";
import { paradeepContent } from "./paradeep-content";
import type { PropertyContent, PropertyListItem, PropertySlug } from "./types";

function dhamaraContent(): PropertyContent {
  const base = "/dhamara";
  const roomsList: PropertyContent["rooms"]["list"] = [
    {
      id: roomTypes.deluxe.id,
      label: roomTypes.deluxe.label,
      name: roomTypes.deluxe.name,
      price: roomTypes.deluxe.price,
      extra: roomTypes.deluxe.extra,
      description: roomTypes.deluxe.description,
      amenities: roomTypes.deluxe.amenities,
      image: roomTypes.deluxe.image,
      imageAlt: roomTypes.deluxe.imageAlt,
    },
    {
      id: roomTypes.premium.id,
      label: roomTypes.premium.label,
      name: roomTypes.premium.name,
      price: roomTypes.premium.price,
      extra: roomTypes.premium.extra,
      description: roomTypes.premium.description,
      amenities: roomTypes.premium.amenities,
      image: roomTypes.premium.image,
      imageAlt: roomTypes.premium.imageAlt,
    },
  ];

  return {
    slug: "dhamara",
    site: {
      name: "Hotel Golden Anchor, Dhamara",
      tagline: "Dhamara · Coastal Calm",
      phone: "+91 6722 222 401",
      email: "info@goldenanchor.com",
      address: "Dhamara, Bhadrak, Odisha",
    },
    navLinks: [
      { href: `${base}#about`, label: "About" },
      { href: `${base}#rooms`, label: "Rooms" },
      { href: `${base}#dining`, label: "Dining" },
      { href: `${base}#venues`, label: "Venues" },
      { href: `${base}#location`, label: "Location" },
      { href: `${base}/contact`, label: "Contact" },
    ],
    hero: {
      badge: "Hotel Golden Anchor, Dhamara",
      title: "Coastal Welcome",
      titleAccent: "Near Dhamra Port",
      subtitle:
        "Steady hospitality on Odisha's northern coast — comfortable rooms, dining, and care minutes from Dhamra Port.",
      stats: [
        { value: "30+", label: "Rooms" },
        { value: "Dining", label: "On Site" },
        { value: "Since", label: "2015" },
      ],
      primaryCta: "Explore Rooms",
      secondaryCta: "Plan Your Stay",
    },
    features: [...features],
    about: {
      intro:
        "On the quiet shores of Dhamara, Hotel Golden Anchor offers a coastal welcome minutes from Dhamra Port. Since 2015, we have extended the same maritime promise that began in Paradeep — steady hospitality and genuine care.",
      second:
        "Business guests, port visitors, and families find comfortable rooms, dining, and the human touch that turns a routine stay into a familiar return.",
      promise: {
        eyebrow: "Our Promise",
        title: "Maritime warmth,",
        titleAccent: "steady comfort",
        body: "Hotel Golden Anchor, Dhamara brings together comfortable accommodation, dining, and welcoming spaces for port visitors and coastal travellers.",
        highlights: [
          "Comfortable Rooms",
          "Soulful Dining",
          "Celebration Venues",
          "Near the Port",
        ],
      },
    },
    rooms: {
      layout: "tabs",
      eyebrow: "Our Accommodations",
      title: "Rooms Designed for Rest,",
      titleAccent: "Renewed Every Stay",
      intro:
        "Choose from our Deluxe or Premium rooms — comfortable beds, modern amenities, and a steady Golden Anchor welcome.",
      ctaLabel: "View All Rooms & Tariff",
      list: roomsList,
    },
    roomAmenities: [...roomAmenities],
    dining: {
      eyebrow: "Dining",
      title: "Good Food &",
      titleAccent: "Familiar Flavours",
      body: "Multi-cuisine dining with dishes guests return for — from relaxed meals to family gatherings.",
      ctaLabel: "Explore Dining",
    },
    venues: {
      eyebrow: "Celebration Spaces",
      title: "Every Celebration Deserves",
      titleAccent: "a Grand Stage",
      body: "Versatile spaces for social gatherings, receptions, conferences, and business meets.",
      ctaLabel: "Plan Your Event",
      imageBadge: "Events & Meetings",
    },
    location: {
      eyebrow: "Location",
      title: "Perfectly Placed for",
      titleAccent: "Port & Coastal Journeys",
      intro:
        "Minutes from Dhamra Port — with key destinations and transport within reach.",
    },
    distances: [
      { place: "Dhamra Port", distance: "~5 km" },
      { place: "Dhamra Bus Stand", distance: "~6 km" },
      { place: "Chandabali", distance: "Region" },
      { place: "Bhadrak", distance: "District hub" },
      { place: "Bhubaneswar Airport", distance: "~180 km" },
    ],
    heritage: {
      eyebrow: "Discover the Coast",
      title: "Port Access &",
      titleAccent: "Coastal Calm",
      intro:
        "From harbour access to quieter shores — the setting for every Golden Anchor stay at Dhamara.",
      items: [
        {
          tag: "Port Access",
          title: "Dhamra Port",
          distance: "~5 km",
          text: "A practical base for port visits, project stays, and business on Odisha's northern coast.",
        },
        {
          tag: "Quiet Shores",
          title: "Coastal Setting",
          text: "Green, quieter shores — space to breathe between meetings and port calls.",
        },
        {
          tag: "Since 2015",
          title: "Golden Anchor Dhamara",
          text: "We carried our maritime welcome north to offer the same Golden Anchor promise at Dhamara.",
        },
        {
          tag: "Group Heritage",
          title: "Born at Sea",
          text: "Part of the Golden Anchor family — a captain never abandons his ship, or those in our care.",
        },
      ],
    },
    perks: [...perks],
    testimonials: [...propertyTestimonials],
    ctaBanner: {
      title: "Your Coastal Stay",
      titleAccent: "Starts Here",
      line1: "Enquire for room tariffs and availability at Hotel Golden Anchor, Dhamara.",
      line2: "Steady hospitality shaped by Odisha's maritime spirit.",
      primaryCta: "Book Directly and Save",
      secondaryCta: "Call Us to Reserve",
    },
  };
}

const configs: Record<PropertySlug, PropertyContent> = {
  paradeep: paradeepContent,
  dhamara: dhamaraContent(),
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
    tagline: "Calm on the northern coast",
    image: "/images/hero-burgundy.jpg",
    imageAlt: "Golden Anchor Dhamara — serene coastal setting",
  },
];

export function getPropertyContent(slug: PropertySlug): PropertyContent {
  return configs[slug];
}