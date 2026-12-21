export const site = {
  name: "Golden Anchor",
  tagline: "Reserved for the Exceptional",
  phone: "+91 83289 58822",
  email: "info@goldenanchor.com",
  address:
    "Chandan Hazuri Road, Near Sanskrit University, In front of Ramakrishna Mission Ashram, Puri - 752001, Odisha",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#rooms", label: "Rooms" },
  { href: "#dining", label: "Dining" },
  { href: "#venues", label: "Venues" },
  { href: "#heritage", label: "Heritage" },
  { href: "#blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const heroSlides = [
  {
    title: "Come for the Temple.",
    titleAccent: "Stay for the Soul.",
    subtitle:
      "Puri's most intimate luxury hotel, a sanctuary of calm and elegance, just moments from the Bay of Bengal and the eternal spirit of Jagannath.",
  },
  {
    title: "Boutique comfort",
    titleAccent: "with a touch of Grandeur.",
    subtitle:
      "A luxury boutique hotel in the heart of Puri, where timeless devotion meets modern comfort, steps from the sacred Jagannath Temple and the Bay of Bengal.",
  },
  {
    title: "Where devotion meets",
    titleAccent: "contemporary elegance.",
    subtitle:
      "36 elegantly appointed rooms, rooftop dining, and a grand celebration hall — crafted for pilgrims, travellers, and discerning guests alike.",
  },
] as const;

export const features = [
  {
    title: "Grand Deluxe & Premium",
    description: "Categories for maximum comfort and pure relaxation",
    stat: "36",
    statLabel: "Rooms",
    icon: "bed" as const,
  },
  {
    title: "Sunshine Restaurant",
    description: "Multi-cuisine restaurant with an ambiance to match",
    stat: "5th",
    statLabel: "Floor Rooftop",
    icon: "dining" as const,
  },
  {
    title: "Grand Celebration Hall",
    description:
      "A versatile space for elegant celebrations, corporate events, meetings, and special gatherings.",
    stat: "1,800",
    statLabel: "Sq. Ft.",
    icon: "venue" as const,
  },
  {
    title: "Infinity Swimming Pool",
    description:
      "Unwind in our infinity pool with breathtaking views and serene surroundings",
    stat: "900",
    statLabel: "Sq. Ft.",
    icon: "pool" as const,
  },
] as const;

export const roomTypes = {
  deluxe: {
    id: "deluxe",
    label: "Grand Deluxe",
    name: "Grand Deluxe Room",
    size: "292 sq ft",
    price: "5,000",
    extra: "+1000/Extra Person",
    description:
      "All rooms cater your comfort to the fullest. Elegant floors, double bed, wall-mounted LED TV, bathroom with high-quality fittings, large wooden wardrobe, sleek work desk with chair and task lamp, and Wi-Fi connectivity amongst others.",
    amenities: ["Double Bed", "Work Desk", "Task Lamp", "LED TV"],
    image: "/images/room-luxury.jpg",
    imageAlt:
      "Grand Deluxe room with ornate headboard, warm lighting, and elegant furnishings",
  },
  premium: {
    id: "premium",
    label: "Grand Premium",
    name: "Grand Premium Room",
    size: "310 sq ft",
    price: "6,000",
    extra: "+1000/Extra Person",
    description:
      "Our premium category offers enhanced space and refined finishes — king-size comfort, panoramic views, and every amenity for a restful stay near Puri's sacred heart.",
    amenities: ["King Bed", "Work Desk", "Mini Fridge", "LED TV"],
    image: "/images/room-heritage.jpg",
    imageAlt:
      "Grand Premium suite with hand-painted murals, four-poster bed, and window alcove seating",
  },
} as const;

export const roomAmenities = [
  "TV Channels",
  "Tea & Coffee Maker",
  "Mini Fridge",
  "WiFi Internet",
  "Laundry Service",
  "Room Dining",
] as const;

export const distances = [
  { place: "Lord Jagannath Temple", distance: "1 km" },
  { place: "Sea Beach", distance: "0.5 km" },
  { place: "Railway Station", distance: "1.5 km" },
  { place: "Bus Stand", distance: "2.5 km" },
  { place: "Airport", distance: "60 km" },
  { place: "Konark Sun Temple", distance: "37 km" },
] as const;

export const heritage = [
  {
    tag: "Divine Blessings",
    title: "Jagannath Temple",
    distance: "500m",
    text: "Begin your spiritual journey at the sacred 12th-century Jagannath Temple, one of the Char Dham pilgrimage sites.",
  },
  {
    tag: "Sacred Cuisine",
    title: "Mahaprasad",
    distance: "Temple",
    text: "Experience Abadha, the divine offering from Jagannath Temple's kitchen — prepared without onion and garlic, carrying centuries of tradition.",
  },
  {
    tag: "Golden Sands",
    title: "Puri Beach",
    distance: "1 km",
    text: "Witness spectacular sunrises over the Bay of Bengal with golden sand, fishing boats, and evening cultural performances.",
  },
  {
    tag: "Architectural Marvel",
    title: "Konark Sun Temple",
    distance: "35 km",
    text: "A UNESCO World Heritage Site designed as a colossal chariot of the Sun God — a testament to Kalinga architecture.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Golden Anchor transformed our golden anniversary into an unforgettable royal experience. The Grand Premium Room, impeccable service, and personalized dinner made us feel like true royalty.",
    name: "Rajat & Priya Sharma",
    context: "Wedding Anniversary Celebration · New Delhi",
  },
  {
    quote:
      "Having stayed at the finest hotels abroad, I can say Golden Anchor holds its own. The blend of colonial architecture with Indian grandeur is extraordinary — truly a gem in Puri.",
    name: "James Morrison",
    context: "Luxury Traveller · London",
  },
  {
    quote:
      "We hosted our annual board meeting and evening gala in the Grand Celebration Hall. World-class amenities and attention to detail exceeded every expectation.",
    name: "Corporate Guest",
    context: "Annual Conference · Mumbai",
  },
] as const;

export const perks = [
  "Complimentary Breakfast",
  "Welcome Drink on Arrival",
  "Swimming Pool Access",
  "In-Room Dining",
  "Temple Darshan Assistance",
  "Doctor on Call",
  "Laundry Service",
  "High-Speed Wi-Fi",
  "Travel Desk Assistance",
] as const;