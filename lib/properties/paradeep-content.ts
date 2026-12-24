import type { PropertyContent } from "./types";

const base = `/${"paradeep"}`;

export const paradeepContent: PropertyContent = {
  slug: "paradeep",
  site: {
    name: "Hotel Golden Anchor, Paradeep",
    tagline: "Paradeep · Port Town Welcome",
    phone: "+91 6722 222 401",
    email: "info@goldenanchor.com",
    address: "Officers Club Road, Madhuban, Paradeep, Jagatsinghpur, Odisha",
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
    badge: "Hotel Golden Anchor, Paradeep",
    title: "A Story Anchored in",
    titleAccent: "the Spirit of the Sea.",
    subtitle:
      "Conceived from a vision shaped by life at sea, Hotel Golden Anchor has grown alongside the port town of Paradeep, carrying forward a tradition of warm hospitality for generations of travellers.",
    stats: [
      { value: "42", label: "Rooms" },
      { value: "3", label: "Room Categories" },
      { value: "2", label: "Dining Outlets" },
    ],
    primaryCta: "Explore Rooms",
    secondaryCta: "Plan Your Stay",
  },
  features: [
    {
      stat: "42",
      statLabel: "Rooms",
      title: "Rooms",
      description: "Three categories for business and leisure stays.",
      icon: "bed",
    },
    {
      stat: "Orchid & Horizon",
      statLabel: "Dining",
      title: "Dining",
      description: "Multi-cuisine dining experiences.",
      icon: "dining",
    },
    {
      stat: "Dealmaker",
      statLabel: "Bar",
      title: "Bar",
      description: "An inviting space for evening drinks.",
      icon: "bar",
    },
    {
      stat: "Banquet & Lawn",
      statLabel: "Events",
      title: "Events",
      description: "Spaces for celebrations and gatherings.",
      icon: "venue",
    },
    {
      stat: "Gym & Recreation",
      statLabel: "Leisure",
      title: "Gym & Recreation",
      description: "Stay active or unwind during your visit.",
      icon: "pool",
    },
  ],
  about: {
    intro:
      "Paradeep is a town shaped by the sea, its bustling port and the people whose lives and livelihoods are connected to maritime trade. It was in this setting that the vision for Hotel Golden Anchor took shape. Conceived in 1984 by two former Merchant Navy officers, the idea was to create a place of hospitality for a town built around the sea. Over the years, Golden Anchor has grown alongside Paradeep, welcoming port professionals, business travellers and families exploring Odisha's coast.",
    second:
      "Whether you arrive for business at Paradeep Port, an industrial visit, a family holiday by the coast or a special gathering, Hotel Golden Anchor brings together comfortable accommodation, dining and attentive service.",
    quote: {
      text: "The sea, once it casts its spell, holds one in its net of wonder forever.",
      author: "Jacques-Yves Cousteau",
    },
    promise: {
      eyebrow: "Our Promise",
      title: "A Heritage of Hospitality.",
      titleAccent: "A Commitment to Comfort.",
      body: "At Hotel Golden Anchor, our promise is shaped by the spirit of Paradeep and the people who make it what it is. We bring together comfortable accommodation, thoughtful dining and welcoming spaces, with individual attention that makes every guest feel well looked after. Whether you're visiting for work, a coastal getaway or a special occasion, you can expect hospitality rooted in experience and delivered with care.",
      highlights: [
        "Comfortable Accommodation",
        "Soulful Dining",
        "Celebration Venues",
        "Personalised Hospitality",
      ],
    },
  },
  rooms: {
    layout: "stacked",
    eyebrow: "Our Accommodations",
    title: "Rooms Designed for Rest,",
    titleAccent: "Renewed Every Stay",
    intro:
      "Choose from Executive, Deluxe and Club rooms — comfortable stays at the heart of Paradeep.",
    ctaLabel: "View All Rooms & Tariff",
    list: [
      {
        id: "executive",
        label: "Executive",
        name: "Executive Room",
        price: "₹ 3000/Night",
        description:
          "A comfortable retreat designed for a restful stay, featuring a well-appointed bedroom, attached bathroom, complimentary Wi-Fi and essential modern amenities. An ideal choice for business travellers visiting Paradeep.",
        amenities: [
          "Double Bed",
          "Attached Bathroom",
          "Wi-Fi",
          "Modern Amenities",
        ],
        image: "/images/room-luxury.jpg",
        imageAlt: "Executive room at Hotel Golden Anchor, Paradeep",
      },
      {
        id: "deluxe",
        label: "Deluxe",
        name: "Deluxe Room",
        price: "₹ 3800/Night",
        description:
          "Enjoy added comfort and space in a thoughtfully appointed room, offering a welcoming setting for couples and guests looking to unwind after a day in Paradeep.",
        amenities: [
          "Double Bed",
          "Attached Bathroom",
          "Wi-Fi",
          "Modern Amenities",
        ],
        image: "/images/room-heritage.jpg",
        imageAlt: "Deluxe room at Hotel Golden Anchor, Paradeep",
      },
      {
        id: "club",
        label: "Club",
        name: "Club Room",
        price: "₹ 4800/Night",
        description:
          "Our most spacious room category, offering a comfortable setting for families and guests planning a longer stay, with essential amenities for a relaxed experience.",
        amenities: [
          "Double Bed",
          "Attached Bathroom",
          "Wi-Fi",
          "Modern Amenities",
        ],
        image: "/images/room-luxury.jpg",
        imageAlt: "Club room at Hotel Golden Anchor, Paradeep",
      },
    ],
  },
  roomAmenities: [],
  dining: {
    eyebrow: "Orchid Multi-Cuisine Restaurant",
    title: "A Dining Experience",
    titleAccent: "Rooted in Good Food",
    body: "Enjoy a selection of Indian, Chinese and Continental favourites at Orchid, where good food and warm hospitality come together.",
    meta: "Multi-Cuisine Dining | 7:30 AM – 11:00 PM",
    ctaLabel: "Explore Dining",
  },
  venues: {
    eyebrow: "Banquet & Event Spaces",
    title: "Every Celebration Deserves",
    titleAccent: "a Grand Stage",
    body: "Host weddings, receptions, birthday celebrations, corporate meetings and special occasions at Hotel Golden Anchor, Paradeep. With banquet facilities, the Orchid restaurant and an open lawn, there's space for gatherings of different kinds.",
    meta: "Banquet Facilities | Orchid | Outdoor Lawn",
    ctaLabel: "Plan Your Event",
  },
  location: {
    eyebrow: "Positioned for the Coast",
    title: "Well Connected to",
    titleAccent: "the Heart of Paradeep",
    intro:
      "Located on Officers Club Road, Madhuban, Hotel Golden Anchor offers convenient access to Paradeep's coastal attractions, key transport points and maritime landmarks. Whether you are visiting for business or leisure, explore the town with ease.",
    perksTitle: "Guest Facilities",
  },
  distances: [
    { place: "Paradeep Sea Beach", distance: "Approx. 800 m" },
    { place: "Paradeep Lighthouse", distance: "670 m" },
    { place: "Marine Aquarium", distance: "810 m" },
    { place: "Paradeep Port Trust Bus Stand", distance: "1.1 km" },
    { place: "Paradeep Railway Station", distance: "8 km" },
    {
      place: "Biju Patnaik International Airport, Bhubaneswar",
      distance: "Approx. 125 km by road",
    },
  ],
  heritage: {
    eyebrow: "Discover Paradeep",
    title: "Coastal Landscapes &",
    titleAccent: "Maritime Stories",
    intro:
      "Paradeep is where the Bay of Bengal meets a town shaped by the sea. From quiet coastal stretches to maritime landmarks and green spaces, discover a different side of Odisha's coastline.",
    items: [
      {
        title: "Paradeep Sea Beach",
        tag: "The Coastal Escape",
        text: "Open shoreline, sea breeze and the Bay of Bengal. A natural first choice for visitors.",
      },
      {
        title: "Paradeep Lighthouse",
        tag: "A Beacon by the Sea",
        text: "A landmark that reflects Paradeep's maritime identity.",
      },
      {
        title: "Marine Aquarium, Paradeep",
        tag: "Discover Marine Life",
        text: "A family-friendly attraction offering a glimpse into aquatic life.",
      },
      {
        title: "Paradeep Rock Beach",
        tag: "Where the River Meets the Sea",
        text: "Discover a rugged stretch of coastline near the Mahanadi estuary, with rocky shores, sea breezes and views of the meeting point of river and sea.",
      },
    ],
  },
  perks: [
    "Complimentary Wi-Fi",
    "Multi-Cuisine Dining",
    "Dealmaker Bar",
    "Gymnasium",
    "Room Service",
    "Laundry Service",
    "Parking",
    "Billiards",
    "Zapminton",
  ],
  testimonials: [
    {
      quote:
        "I stayed three days at Golden Anchor, Paradip on a business trip. Good room, food was awesome. Restaurant staff are very polite. Reception staff are very cooperative. Huge parking area — recommended.",
      name: "Syama Sundar M",
      context: "Business stay · Cleartrip",
    },
    {
      quote:
        "Located near the shores — probably the best hotel in town. Tariffs are reasonable. Serene views, close to the sea beach.",
      name: "Ankur M",
      context: "Tripadvisor",
    },
    {
      quote:
        "Really enjoyed the food here, especially the seafood and chicken bharta. Staff is courteous and friendly. Great for families.",
      name: "Guest review",
      context: "Cleartrip",
    },
    {
      quote:
        "Room was neat and clean. Room service was very good. Food quality was also very good. Had a comfortable stay.",
      name: "Shreedhar Behera",
      context: "MakeMyTrip",
    },
  ],
  ctaBanner: {
    title: "Your Paradeep Stay Begins at",
    titleAccent: "Golden Anchor",
    line1:
      "Choose from our Executive, Deluxe and Club rooms, with comfortable accommodation and warm hospitality at the heart of Paradeep.",
    line2: "Rooms starting from ₹3,000 per night.",
    primaryCta: "Book Directly with Hotel Golden Anchor",
    secondaryCta: "Call Us to Reserve",
  },
};