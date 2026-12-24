export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
  readMinutes: number;
  body: readonly string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "spirit-of-paradeep-port",
    title: "The Spirit of Paradeep: Where the Sea Meets the Port",
    excerpt:
      "From merchant-navy roots to today’s Paradeep welcome — how a port town shaped Golden Anchor’s hospitality.",
    date: "2025-11-12",
    category: "Heritage",
    image: "/images/hero-pool.jpg",
    imageAlt: "Evening light at Hotel Golden Anchor Paradeep",
    readMinutes: 5,
    body: [
      "Paradeep has always lived to the rhythm of arrivals — ships, crews, families, and business travellers moving through one of Odisha’s busiest gateways. When Golden Anchor opened its doors in 1990, the idea was simple: offer seafarers and visitors the kind of steadiness you feel when you finally reach a familiar port.",
      "That promise still guides us — comfortable rooms within reach of the waterfront, dining that rewards a long day, and a team that treats hospitality as care, not checklist. Whether you are here for the port, the coast, or a gathering with colleagues, Paradeep remains our founding anchor.",
    ],
  },
  {
    slug: "dhamara-coastal-calm",
    title: "Dhamara: Coastal Calm Minutes from Dhamra Port",
    excerpt:
      "Why we extended the Golden Anchor welcome north — quiet shores, port proximity, and space to breathe between journeys.",
    date: "2025-10-03",
    category: "Properties",
    image: "/images/hero-burgundy.jpg",
    imageAlt: "Serene coastal setting near Dhamara",
    readMinutes: 4,
    body: [
      "Dhamara carries a different tempo from Paradeep — softer light, longer pauses, and travellers who often balance port visits with time to reset. Since 2015, Hotel Golden Anchor, Dhamara has been a practical base for site teams and a relaxed stop for families exploring Odisha’s northern coast.",
      "Expect the same maritime courtesy we grew up with in Paradeep: attentive service, honest food, and rooms kept ready for guests who may arrive tired and leave a little more restored.",
    ],
  },
  {
    slug: "odisha-coast-stays-guide",
    title: "Planning a Stay on Odisha’s Coast: Ports, Beaches & Business",
    excerpt:
      "Practical tips for business trips, family breaks, and crew layovers across Paradeep and Dhamara.",
    date: "2025-09-18",
    category: "Travel tips",
    image: "/images/hero.jpg",
    imageAlt: "Coastal Odisha atmosphere",
    readMinutes: 6,
    body: [
      "Coastal Odisha rewards travellers who plan for both movement and downtime. Port visits and industrial sites often run on tight schedules — so choosing a hotel with reliable dining, parking, and early check-in flexibility matters as much as room quality.",
      "At Golden Anchor we see three common rhythms: short business rotations, family weekends that combine the sea with local sights, and maritime crews who need a predictable welcome. Whichever brings you here, reach out early for group rates, event space, or dietary preferences — our teams at Paradeep and Dhamara are used to tailoring stays around real itineraries.",
    ],
  },
  {
    slug: "dining-at-golden-anchor",
    title: "Dining at Golden Anchor: Flavours Worth Returning For",
    excerpt:
      "From coastal favourites to celebration spreads — what guests love at our tables in Paradeep and beyond.",
    date: "2025-08-07",
    category: "Dining",
    image: "/images/dining-bg.jpg",
    imageAlt: "Dining at Golden Anchor",
    readMinutes: 4,
    body: [
      "Our restaurants are where many guests remember their stay — a long lunch after a morning at the port, or an evening meal that turns a business trip into something warmer. Reviews often mention courteous service and dishes that travel well from regional classics to guest favourites.",
      "Planning a private dinner or a larger celebration? Contact either property with your date and guest count — our teams can walk you through menus, seating, and venue options under one roof.",
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}