export const groupSite = {
  name: "Golden Anchor",
  groupName: "Hotel Golden Anchor",
  tagline: "Shaped by the Sea",
  phone: "+91 6722 222 401",
  email: "info@goldenanchor.com",
  address: "Paradeep & Dhamara, Odisha, India",
} as const;

export const groupNavLinks = [
  { href: "/about", label: "About Us" },
  { href: "/#stays", label: "Stays" },
  { href: "/#experiences", label: "Dining & Events" },
  { href: "/#testimonials", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const heroQuickLinks = [
  { href: "/#stays", label: "Rooms", shortLabel: "Rooms" },
  { href: "/#experiences", label: "Dining", shortLabel: "Dining" },
  {
    href: "/#experiences-celebrations",
    label: "Celebrations & Events",
    shortLabel: "Celebrations",
  },
  {
    href: "/#experiences-meetings",
    label: "Meetings & Conferences",
    shortLabel: "Meetings",
  },
] as const;

export const groupProperties = [
  {
    name: "Hotel Golden Anchor, Paradeep",
    location: "Paradeep, Jagatsinghpur",
    description:
      "A port-town welcome near the shores — rooms, dining, and gatherings for guests whose journeys lead to Paradeep.",
    image: "/images/hero-pool.jpg",
    imageAlt: "Golden Anchor Paradeep — coastal hospitality at dusk",
    href: "/paradeep",
  },
  {
    name: "Hotel Golden Anchor, Dhamara",
    location: "Dhamara, Bhadrak",
    description:
      "A coastal base minutes from Dhamara Port — comfort, food, and quiet for business and coastal travellers alike.",
    image: "/images/hero-burgundy.jpg",
    imageAlt: "Golden Anchor Dhamara — serene coastal setting",
    href: "/dhamara",
  },
] as const;

export const stayKinds = [
  {
    title: "Business Trips",
    text: "Convenient stays, attentive service, and spaces that let you rest well between meetings in port towns.",
    image: "/images/room-luxury.jpg",
    imageAlt: "Well-appointed room for business travellers",
  },
  {
    title: "Port & Industrial Visits",
    text: "Close to Paradeep and Dhamara's industrial corridors — practical bases for site visits and project stays.",
    image: "/images/venue-hall.jpg",
    imageAlt: "Professional gathering space near the port",
  },
  {
    title: "Family Holidays",
    text: "Room to spread out, food everyone enjoys, and coastal Odisha within easy reach for shared time away.",
    image: "/images/room-heritage.jpg",
    imageAlt: "Comfortable family room",
  },
  {
    title: "Coastal Escapes",
    text: "Sea breeze, unhurried mornings, and the character of Odisha's coast — a change of pace by the water.",
    image: "/images/hero.jpg",
    imageAlt: "Coastal escape atmosphere",
  },
  {
    title: "Maritime & Crew Stays",
    text: "Hospitality rooted in merchant-navy heritage — reliable welcomes for seafarers, crews, and port visitors.",
    image: "/images/hero-burgundy.jpg",
    imageAlt: "Maritime-inspired hospitality",
  },
] as const;

export const diningHighlights = [
  {
    id: "dining",
    title: "Dining",
    text: "A place to enjoy good food, familiar favourites and flavours worth coming back for.",
    image: "/images/dining-bg.jpg",
    imageAlt: "Restaurant dining at Golden Anchor",
  },
  {
    id: "celebrations",
    title: "Celebrations & Events",
    text: "Spaces for birthdays, receptions, family occasions and other social events worth bringing people together for.",
    image: "/images/venue-hall.jpg",
    imageAlt: "Celebration and event venue",
  },
  {
    id: "meetings",
    title: "Meetings & Conferences",
    text: "Convenient spaces for business meetings, conferences and professional gatherings.",
    image: "/images/hero-burgundy.jpg",
    imageAlt: "Meeting and conference facilities",
  },
  {
    id: "bar",
    title: "Bar",
    text: "Unwind over an evening drink, the exclusive bar at our Paradeep property.",
    image: "/images/hero-pool.jpg",
    imageAlt: "Evening bar ambience at Paradeep",
  },
  {
    id: "gym",
    title: "Gym",
    text: "Keep up with your fitness routine or enjoy some leisure time with gym facilities.",
    image: "/images/room-luxury.jpg",
    imageAlt: "Fitness and leisure facilities",
  },
] as const;

export const groupTestimonials = [
  {
    quote:
      "I stayed three days at Golden Anchor, Paradip on a business trip. Good room, food was awesome. Restaurant staffs are very polite. Reception staffs are very cooperative. Huge parking area u can park your car safely. Recommended.",
    name: "Syama Sundar M",
    context: "Business stay · Paradeep · Cleartrip",
  },
  {
    quote:
      "Located near the shores this is probably the best hotel in Paradip. It' tarrifs are reasonable as well. Serene view of the city, close to the sea beach — I recommend this hotel.",
    name: "Ankur M",
    context: "Solo travel · Paradeep · Tripadvisor",
  },
  {
    quote:
      "My stay for three days and two nights was exhilarating. The quality of food at the restaurant was really great, as were the maintenance services. The rooms were very clean and tidy.",
    name: "Guest review",
    context: "Paradeep · Cleartrip",
  },
  {
    quote:
      "Really enjoyed the food here, specially the Bali prawns and chicken bharta. Staff is really courteous and friendly. Great for families.",
    name: "MrVagabond007",
    context: "Dining · Paradeep · Cleartrip",
  },
  {
    quote:
      "Room no. 301 allotted to me was neat and clean. Rooms service was very good. Food quality was also very good. Had a comfortable stay.",
    name: "Shreedhar Behera",
    context: "January 2024 · Paradeep · MakeMyTrip",
  },
  {
    quote:
      "This is a good place for a comfortable stay at Dhamara. Service from staff was really wonderful. Reception was well decorated — a well-maintained hotel.",
    name: "mayur93",
    context: "Dhamara · Tripadvisor",
  },
] as const;

export const aboutHorizonProperties = [
  "Golden Anchor Resort, Chandaka in Bhubaneswar (restaurant opening 2027)",
  "Gopalpur",
  "Cuttack",
  "Eco Resort in Ganjam",
] as const;

export const aboutLeadership = [
  { name: "Mrs. Annapurna Dash", role: "Managing Director" },
  { name: "Mr. Amarendra Dash", role: "Chairman" },
] as const;