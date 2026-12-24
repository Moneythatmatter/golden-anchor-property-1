export const features = [
  {
    title: "Comfortable Rooms",
    description: "Categories for restful stays after long days at port or on the road",
    stat: "30+",
    statLabel: "Rooms",
    icon: "bed" as const,
  },
  {
    title: "Multi-Cuisine Dining",
    description: "Restaurant favourites, seafood, and flavours guests return for",
    stat: "All",
    statLabel: "Day Dining",
    icon: "dining" as const,
  },
  {
    title: "Celebration & Meeting Spaces",
    description:
      "Venues for social gatherings, receptions, conferences, and business meets.",
    stat: "1,800",
    statLabel: "Sq. Ft.",
    icon: "venue" as const,
  },
  {
    title: "Gym & Leisure",
    description: "Fitness facilities and spaces to unwind during your stay",
    stat: "On",
    statLabel: "Site",
    icon: "pool" as const,
  },
] as const;

export const roomTypes = {
  deluxe: {
    id: "deluxe",
    label: "Deluxe",
    name: "Deluxe Room",
    size: "Spacious",
    price: "On request",
    extra: "Enquire for extras",
    description:
      "Clean, comfortable rooms with quality fittings, wardrobe, work desk, LED TV, and Wi-Fi — designed for business and leisure travellers alike.",
    amenities: ["Double Bed", "Work Desk", "LED TV", "Wi-Fi"],
    image: "/images/room-luxury.jpg",
    imageAlt: "Deluxe room with warm lighting and comfortable furnishings",
  },
  premium: {
    id: "premium",
    label: "Premium",
    name: "Premium Room",
    size: "Enhanced",
    price: "On request",
    extra: "Enquire for extras",
    description:
      "Extra space and refined finishes for guests who want added comfort — ideal for longer port stays and family visits.",
    amenities: ["King Bed", "Work Desk", "Mini Fridge", "LED TV"],
    image: "/images/room-heritage.jpg",
    imageAlt: "Premium room with elegant furnishings",
  },
} as const;

export const roomAmenities = [
  "TV Channels",
  "Tea & Coffee Maker",
  "Room Service",
  "WiFi Internet",
  "Laundry Service",
  "Parking",
] as const;

export const perks = [
  "Restaurant & Room Dining",
  "Event & Meeting Spaces",
  "Ample Parking",
  "Doctor on Call",
  "Laundry Service",
  "High-Speed Wi-Fi",
  "Travel Desk Assistance",
  "Courteous Staff",
  "Port-Proximity",
] as const;

export const propertyTestimonials = [
  {
    quote:
      "I stayed three days on a business trip. Good room, food was awesome. Restaurant staff are very polite. Reception staff are very cooperative. Huge parking area — recommended.",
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
] as const;

export const heroSlides = [
  {
    title: "A port of call",
    titleAccent: "that feels like home.",
    subtitle:
      "Maritime heritage hospitality on Odisha's coast — steady service, warm familiarity, and rooms that welcome you back from the sea.",
  },
  {
    title: "Good food.",
    titleAccent: "Memorable gatherings.",
    subtitle:
      "Dining, celebrations, and meeting spaces for guests travelling for work, family time, or life by the coast.",
  },
  {
    title: "Since 1990.",
    titleAccent: "Rooted in the sea.",
    subtitle:
      "The same promise wherever we anchor: a captain never abandons his ship — and we never turn away those who trust us.",
  },
] as const;