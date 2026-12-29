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
    image: "/images/paradeep-hotel-hero.jpg",
    imageAlt: "Hotel Golden Anchor, Paradeep — exterior view of the property",
    href: "/paradeep",
  },
  {
    name: "Hotel Golden Anchor, Dhamara",
    location: "Dhamara, Bhadrak",
    description:
      "A coastal base minutes from Dhamara Port — comfort, food, and quiet for business and coastal travellers alike.",
    image: "/images/dhamara-hotel-hero.jpg",
    imageAlt: "Hotel Golden Anchor, Dhamara — exterior view of the property",
    href: "/dhamara",
  },
] as const;

export const stayKinds = [
  {
    title: "Business Trips",
    text: "Convenient stays, attentive service, and spaces that let you rest well between meetings in port towns.",
    image: "/images/group-stay-business.jpg",
    imageAlt: "Business traveller welcomed at hotel reception",
  },
  {
    title: "Port & Industrial Visits",
    text: "Close to Paradeep and Dhamara's industrial corridors — practical bases for site visits and project stays.",
    image: "/images/group-stay-port-industrial.jpg",
    imageAlt: "Travellers checking in at a hotel lobby near the port",
  },
  {
    title: "Family Holidays",
    text: "Room to spread out, food everyone enjoys, and coastal Odisha within easy reach for shared time away.",
    image: "/images/group-stay-family.jpg",
    imageAlt: "Family enjoying time together on the coast",
  },
  {
    title: "Coastal Escapes",
    text: "Sea breeze, unhurried mornings, and the character of Odisha's coast — a change of pace by the water.",
    image: "/images/group-stay-coastal.webp",
    imageAlt: "Aerial view of Odisha's coastline and sandy beach",
  },
  {
    title: "Maritime & Crew Stays",
    text: "Hospitality rooted in merchant-navy heritage — reliable welcomes for seafarers, crews, and port visitors.",
    image: "/images/dhamara-room.jpg",
    imageAlt: "Comfortable hotel bedroom for seafarers and crew stays",
  },
] as const;

export const diningHighlights = [
  {
    id: "dining",
    title: "Dining",
    text: "A place to enjoy good food, familiar favourites and flavours worth coming back for.",
    image: "/images/dhamara-dining-tandoori.jpg",
    imageAlt: "Multi-cuisine dining at Hotel Golden Anchor",
  },
  {
    id: "celebrations",
    title: "Celebrations & Events",
    text: "Spaces for birthdays, receptions, family occasions and other social events worth bringing people together for.",
    image: "/images/paradeep-dining-banquet.jpg",
    imageAlt: "Banquet and celebration space at Golden Anchor, Paradeep",
  },
  {
    id: "meetings",
    title: "Meetings & Conferences",
    text: "Convenient spaces for business meetings, conferences and professional gatherings.",
    image: "/images/meetings-conference-lounge.jpg",
    imageAlt: "Lounge and meeting space at Hotel Golden Anchor",
  },
  {
    id: "bar",
    title: "Bar",
    text: "Unwind over an evening drink, the exclusive bar at our Paradeep property.",
    image: "/images/dealmaker-bar-glass.jpg",
    imageAlt: "An evening drink at Dealmaker bar, Hotel Golden Anchor, Paradeep",
  },
  {
    id: "gym",
    title: "Gym",
    text: "Keep up with your fitness routine or enjoy some leisure time with gym facilities.",
    image: "/images/paradeep-gym.jpg",
    imageAlt: "On-site gym at Hotel Golden Anchor, Paradeep",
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