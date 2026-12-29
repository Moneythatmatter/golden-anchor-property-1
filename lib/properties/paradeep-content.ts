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
    logo: {
      src: "/images/logos/paradeep-main-logo.png",
      alt: "Golden Anchor Hotles, Paradeep",
      width: 1024,
      height: 458,
    },
  },
  navLinks: [
    { href: `${base}/about`, label: "About" },
    { href: `${base}/rooms`, label: "Rooms" },
    { href: `${base}/dining`, label: "Dining" },
    { href: `${base}/venues`, label: "Venues" },
    { href: `${base}/discover`, label: "Discover" },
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
    video: "/videos/paradeep.mp4",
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
        image: "/images/paradeep-room-bedroom.jpg",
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
        image: "/images/paradeep-room-bed.jpg",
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
        image: "/images/paradeep-room-bedroom.jpg",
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
    image: "/images/paradeep-dining-banquet.jpg",
    imageAlt: "Dining hall at Hotel Golden Anchor, Paradeep",
  },
  venues: {
    eyebrow: "Banquet & Event Spaces",
    title: "Every Celebration Deserves",
    titleAccent: "a Grand Stage",
    body: "Host weddings, receptions, birthday celebrations, corporate meetings and special occasions at Hotel Golden Anchor, Paradeep. With banquet facilities, the Orchid restaurant and an open lawn, there's space for gatherings of different kinds.",
    meta: "Banquet Facilities | Orchid | Outdoor Lawn",
    ctaLabel: "Plan Your Event",
    image: "/images/paradeep-dining-banquet.jpg",
    imageAlt: "Banquet and dining space at Hotel Golden Anchor, Paradeep",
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
  aboutPage: {
    banner: {
      eyebrow: "Our Heritage",
      title: "A Stay Shaped by the Spirit of Paradeep",
      subtitle:
        "A welcoming address in Odisha's maritime town, Hotel Golden Anchor brings together comfortable accommodation, thoughtful dining and warm hospitality for business and leisure travellers.",
      image: "/images/paradeep-hotel-hero.jpg",
      imageAlt: "Hotel Golden Anchor, Paradeep — exterior view of the property",
    },
    story: {
      eyebrow: "Our Story",
      title: "Welcome to Golden Anchor",
      titleAccent: "A Familiar Address in Paradeep",
      paragraphs: [
        "Paradeep has always had a life of its own. Ships arrive at its port, businesses keep the town moving, and the coastline offers a quieter side to the city. Hotel Golden Anchor is part of this landscape, located in Madhuban and welcoming guests who come to Paradeep for work, family visits and time by the sea.",
        "The hotel brings together 42 rooms across Executive, Deluxe and Club categories, two restaurants, a bar, banquet spaces and recreational facilities. From a business trip to a family stay or a celebration, Golden Anchor offers a place to stay, dine and spend time in the heart of Paradeep.",
      ],
    },
    facts: {
      eyebrow: "Property Facts",
      title: "Hotel at a Glance",
      rows: [
        { feature: "Total Rooms", details: "42" },
        { feature: "Room Categories", details: "Executive, Deluxe & Club" },
        { feature: "Restaurants", details: "Orchid & Horizon" },
        { feature: "Bar", details: "Dealmaker" },
        { feature: "Banquet Facilities", details: "Indoor event spaces and lawn" },
        { feature: "Recreation", details: "Gymnasium, billiards and Zapminton" },
        {
          feature: "Location",
          details: "Madhuban, Paradeep, Odisha",
        },
      ],
    },
    philosophy: {
      eyebrow: "Our Philosophy",
      title: "What Makes a Stay at Golden Anchor",
      intro:
        "A stay at Hotel Golden Anchor can mean different things to different guests. For some, it's a convenient base for work around Paradeep Port. For others, it's time with family, a meal with friends or a celebration with people who matter. We've brought together the spaces and services to make room for all of these experiences.",
      pillars: [
        {
          title: "Comfort",
          description:
            "Choose from 42 rooms across Executive, Deluxe and Club categories, each offering a place to settle in after a day in Paradeep.",
        },
        {
          title: "Dine",
          description:
            "From Indian and Chinese to Continental favourites, our restaurants offer a choice of flavours. Guests can also enjoy an evening at Dealmaker, our in-house bar.",
        },
        {
          title: "Celebration",
          description:
            "Our banquet facilities and lawn provide settings for celebrations, social gatherings and business events.",
        },
        {
          title: "Enjoy",
          description:
            "Spend some time at the gym, enjoy a game of billiards or try your hand at Zapminton during your stay.",
        },
      ],
    },
    location: {
      eyebrow: "Location",
      title: "Find Us At the Heart of Paradeep",
      intro:
        "Situated on Officers Club Road, Madhuban, Hotel Golden Anchor offers convenient access to the town's coastal attractions, transport points and commercial areas. Its location makes it a practical choice for guests visiting Paradeep for business or leisure.",
    },
    cta: {
      title: "Make Golden Anchor Your Address in Paradeep",
      subtitle:
        "Whether you are visiting for business, spending time with family or planning a special occasion, we look forward to welcoming you.",
      primaryCta: "Explore Our Rooms",
      secondaryCta: "Call Us to Reserve",
    },
  },
  roomsPage: {
    banner: {
      eyebrow: "Accommodations",
      title: "A Place to Call Yours in Paradeep",
      subtitle:
        "Whether Paradeep brings you here for work, family time or a visit to the coast, find a room that makes your stay comfortable.",
    },
    intro: {
      eyebrow: "Choose Your Haven",
      title: "Explore Our Accommodations",
      body:
        "Every room at Hotel Golden Anchor is designed to offer a comfortable and welcoming retreat, with modern amenities and thoughtful essentials for a pleasant stay in Paradeep.",
    },
    rooms: [
      {
        id: "executive",
        tagline: "A Comfortable Stay for Every Visit",
        name: "Executive Room",
        bedType: "Double Bed",
        occupancy: "2",
        tariff: "Starting from ₹3,000 per night*",
        description:
          "The Executive Room brings together the essentials for a comfortable stay. With a double bed, television, wardrobe and two single-seater lounge chairs, it offers a welcoming space to settle in, enjoy a cup of tea or unwind after a day in Paradeep.",
        features: [
          "Double Bed",
          "LED Television",
          "Mini Fridge",
          "Wardrobe",
          "Single-Seater Lounge Chair",
          "Premium Linens",
          "Attached Bathroom",
        ],
        included: [
          "Complimentary Breakfast",
          "High-Speed Wi-Fi",
          "Daily Housekeeping",
          "Newspaper on Request",
          "Gym and Yoga",
          "Spa and Fitness",
        ],
        image: "/images/paradeep-room-bedroom.jpg",
        imageAlt: "Executive room at Hotel Golden Anchor, Paradeep",
      },
      {
        id: "deluxe",
        tagline: "Comfort with Thoughtful Essentials",
        name: "Deluxe Room",
        bedType: "Double Bed",
        occupancy: "2",
        tariff: "Starting from ₹3,800 per night*",
        description:
          "The Deluxe Room offers a comfortable setting for guests visiting Paradeep for business or leisure. Its practical furnishings, including a double bed, television, wardrobe and two lounge chairs, make it easy to settle in and enjoy some downtime during your stay.",
        features: [
          "Double Bed",
          "LED Television",
          "Mini Fridge",
          "Wardrobe",
          "Single-Seater Lounge Chair",
          "Premium Linens",
          "Attached Bathroom",
        ],
        included: [
          "Complimentary Breakfast",
          "High-Speed Wi-Fi",
          "Daily Housekeeping",
          "Newspaper on Request",
          "Gym and Yoga",
          "Spa and Fitness",
        ],
        image: "/images/paradeep-room-bed.jpg",
        imageAlt: "Deluxe room at Hotel Golden Anchor, Paradeep",
      },
      {
        id: "club",
        tagline: "A Relaxing Space to Unwind",
        name: "Club Room",
        bedType: "Double Bed",
        occupancy: "3",
        tariff: "Starting from ₹4,800 per night*",
        description:
          "The Club Room provides a welcoming space to return to after a busy day in Paradeep. With its comfortable bedding, convenient in-room amenities and a dedicated seating corner, it offers guests a place to relax and make themselves at home.",
        features: [
          "Double Bed",
          "LED Television",
          "Mini Fridge",
          "Wardrobe",
          "Single-Seater Lounge Chair",
          "Premium Linens",
          "Attached Bathroom",
        ],
        included: [
          "Complimentary Breakfast",
          "High-Speed Wi-Fi",
          "Daily Housekeeping",
          "Newspaper on Request",
          "Gym and Yoga",
          "Spa and Fitness",
        ],
        image: "/images/paradeep-room-bedroom.jpg",
        imageAlt: "Club room at Hotel Golden Anchor, Paradeep",
      },
    ],
    facilities: {
      eyebrow: "Facilities & Services",
      title: "Comforts and Conveniences at Golden Anchor",
      intro:
        "A comfortable stay goes beyond the room. At Hotel Golden Anchor, Paradeep, guests can enjoy essential in-room amenities, convenient services and facilities for dining, wellness, recreation and gatherings. Whether you're visiting for business or leisure, everything is thoughtfully brought together to make your stay pleasant.",
      groups: [
        {
          title: "In-Room Essentials",
          items: ["LED Television", "High-Speed Wi-Fi", "Mini Fridge", "Premium Linens"],
        },
        {
          title: "Guest Services",
          items: [
            "Complimentary Breakfast",
            "Daily Housekeeping",
            "Gym & Spa",
            "Room Service",
          ],
        },
        {
          title: "Dining & Recreation",
          items: [
            "Orchid & Horizon",
            "Dealmaker Bar",
            "Gymnasium",
            "Billiards & Zapminton",
          ],
        },
        {
          title: "Events & Gatherings",
          items: [
            "Banquet Facilities",
            "Outdoor Lawn",
            "Wedding Celebrations",
            "Corporate Events",
          ],
        },
      ],
      footnote:
        "Additional services and arrangements can be discussed with the hotel team. Please contact reception for assistance with your requirements.",
    },
    reserve: {
      eyebrow: "Reserve Your Stay",
      title: "Your Paradeep Stay Begins at",
      titleAccent: "Golden Anchor",
      subtitle:
        "Choose from our Executive, Deluxe and Club rooms, with comfortable accommodation and warm hospitality at the heart of Paradeep.",
      line2: "Rooms starting from ₹3,000 per night.",
      primaryCta: "Book Directly with Hotel Golden Anchor",
      secondaryCta: "Call Us to Reserve",
      contactHeading: "Get in Touch",
      contact: {
        reservationsLabel: "Reservations",
        phone: "7381325555",
        emailLabel: "Email",
        email: "booking@hotelgoldenanchor.com",
        locationLabel: "Location",
        addressLines: [
          "Hotel Golden Anchor,",
          "Officers Club Road, Madhuban,",
          "Paradeep, Odisha – 754142.",
        ],
      },
      footerLinks: [
        { href: `${base}/about`, label: "About Us" },
        { href: `${base}/rooms`, label: "Rooms" },
        { href: `${base}/dining`, label: "Dining" },
        { href: `${base}/venues`, label: "Events & Banquets" },
        { href: `${base}/discover`, label: "Discover Paradeep" },
      ],
    },
  },
  diningPage: {
    banner: {
      eyebrow: "Culinary Excellence",
      title: "A Taste of Good Hospitality",
      subtitle:
        "From familiar Indian favourites to Chinese and Continental preparations, dining at Hotel Golden Anchor brings together a choice of flavours for guests and visitors in Paradeep.",
    },
    restaurants: {
      eyebrow: "Our Restaurants",
      title: "Dining at Golden Anchor",
      list: [
        {
          id: "orchid",
          name: "Orchid Restaurant",
          tagline: "A Multi-Cuisine Dining Experience",
          description:
            "Orchid brings together Indian, Chinese and Continental favourites in a welcoming restaurant setting. Whether you're joining us for a relaxed meal or dining with family and colleagues, enjoy a selection of dishes suited to different tastes.",
          cuisines: "Indian | Chinese | Continental",
          cta: "Reserve Your Table",
          ctaHref: "contact",
          image: "/images/paradeep-dining-banquet.jpg",
          imageAlt: "Orchid multi-cuisine restaurant at Hotel Golden Anchor, Paradeep",
        },
        {
          id: "horizon",
          name: "Horizon Restaurant",
          tagline: "A Place for Good Food and Good Company",
          description:
            "Horizon is another dining destination within Hotel Golden Anchor, offering guests an additional choice during their stay. Enjoy a meal with family, colleagues or fellow travellers in a comfortable setting.",
          cta: "Reserve Your Table",
          ctaHref: "contact",
          image: "/images/paradeep-horizon-restaurant.jpg",
          imageAlt: "Horizon restaurant dining room at Hotel Golden Anchor, Paradeep",
        },
      ],
    },
    bar: {
      eyebrow: "The Bar",
      name: "Dealmaker",
      description:
        "For those looking to unwind after a day in Paradeep, Dealmaker offers an in-house bar experience at Hotel Golden Anchor. A place to sit back, catch up and enjoy a relaxed evening.",
      cta: "Discover Dealmaker",
      image: "/images/dealmaker-bar-glass.jpg",
      imageAlt: "An evening drink at Dealmaker bar, Hotel Golden Anchor, Paradeep",
    },
    gallery: {
      eyebrow: "A Visual Taste",
      title: "A Look Inside Our Dining Spaces",
      intro:
        "Explore the restaurants, their interiors, table settings and the food served at Hotel Golden Anchor.",
      images: [
        {
          src: "/images/paradeep-dining-banquet.jpg",
          alt: "Banquet and dining hall at Hotel Golden Anchor, Paradeep",
        },
        {
          src: "/images/paradeep-horizon-restaurant.jpg",
          alt: "Horizon restaurant interior and seating",
        },
        {
          src: "/images/paradeep-dining-food-grilled-fish.jpg",
          alt: "Grilled fish and multi-cuisine plating at Orchid",
        },
        {
          src: "/images/paradeep-dining-food-platter.jpg",
          alt: "Indian appetisers and chef’s presentation at Golden Anchor",
        },
      ],
    },
    reserve: {
      eyebrow: "Reserve Your Table",
      title: "Make Time for a Good Meal",
      subtitle:
        "Whether you're staying with us or visiting for a meal, Orchid and Horizon welcome you to enjoy dining at Hotel Golden Anchor, Paradeep. For table enquiries and dining-related information, get in touch with our team.",
      contact: {
        phoneLabel: "Call for Enquiries",
        phone: "+91 73813 25555",
        emailLabel: "Email",
        email: "booking@hotelgoldenanchor.com",
        locationLabel: "Location",
        address:
          "Hotel Golden Anchor, Officers Club Road, Madhuban, Paradeep, Odisha – 754142.",
      },
    },
  },
  venuesPage: {
    banner: {
      eyebrow: "Events & Venues",
      title: "Our Venues",
      subtitle:
        "Discover our exquisite event spaces designed to make your celebrations truly memorable.",
    },
    intro: {
      eyebrow: "Celebrations & Gatherings",
      title: "Spaces for Every Occasion",
      body:
        "From wedding celebrations and family gatherings to corporate events, Hotel Golden Anchor offers versatile spaces in Paradeep to bring people together. Choose between an indoor banquet hall and an open-air lawn for occasions both intimate and grand.",
    },
    spaces: [
      {
        id: "banquet-hall",
        eyebrow: "The Banquet Hall",
        title: "Gather, Celebrate and Connect",
        capacity: "Up to 150 Guests",
        description:
          "Host your special occasions and professional gatherings in the banquet hall at Hotel Golden Anchor, Paradeep. Suitable for wedding functions, receptions, birthday celebrations, social gatherings and corporate events, the hall offers an indoor setting for bringing your guests together.",
        idealFor: [
          "Wedding Functions",
          "Receptions",
          "Birthday Celebrations",
          "Corporate Meetings",
          "Social Gatherings",
          "Family Functions",
        ],
        highlights: ["In-House Catering Available"],
        cta: "Enquire Now",
        image: "/images/paradeep-dining-banquet.jpg",
        imageAlt: "Banquet hall at Hotel Golden Anchor, Paradeep",
      },
      {
        id: "outdoor-lawn",
        eyebrow: "The Outdoor Lawn",
        title: "Open-Air Celebrations, Made Memorable",
        capacity: "Up to 500 Guests",
        description:
          "For occasions that call for an open-air setting, the lawn at Hotel Golden Anchor offers space for larger celebrations and gatherings. With a capacity of up to 500 guests, it is suited to weddings, receptions, parties and social events.",
        idealFor: [
          "Weddings",
          "Wedding Receptions",
          "Anniversary Celebrations",
          "Large Social Gatherings",
          "Parties",
          "Special Occasions",
        ],
        cta: "Enquire Now",
        image: "/images/paradeep-outdoor-lawn.webp",
        imageAlt: "Outdoor lawn for events at Hotel Golden Anchor, Paradeep",
      },
    ],
    gallery: {
      eyebrow: "A Closer Look",
      title: "Explore Our Event Spaces",
      intro:
        "Take a look at the banquet hall and outdoor lawn at Hotel Golden Anchor — settings for celebrations and gatherings in Paradeep.",
      images: [
        {
          src: "/images/paradeep-dining-banquet.jpg",
          alt: "Banquet hall at Hotel Golden Anchor, Paradeep",
        },
        {
          src: "/images/paradeep-outdoor-lawn.webp",
          alt: "Outdoor lawn at Hotel Golden Anchor, Paradeep",
        },
      ],
    },
    plan: {
      eyebrow: "Plan Your Event",
      title: "Let's Bring Your Gathering Together",
      subtitle:
        "Planning a wedding, reception, corporate meeting or family celebration in Paradeep? Get in touch with Hotel Golden Anchor to discuss your event requirements and explore the right venue for your gathering.",
      cta: "Enquire Now",
      contact: {
        phoneLabel: "Events & Reservations",
        phone: "+91 73813 25555",
        emailLabel: "Email",
        email: "booking@hotelgoldenanchor.com",
        locationLabel: "Location",
        address:
          "Hotel Golden Anchor, Officers Club Road, Madhuban, Paradeep, Odisha – 754142.",
      },
    },
  },
  discoverPage: {
    banner: {
      eyebrow: "Discover Paradeep",
      title: "A Coastal Town with Stories to Tell",
      subtitle:
        "From the shores of the Bay of Bengal to maritime landmarks and scenic coastal viewpoints, discover the places that make Paradeep worth exploring. Whether you're here for a short visit or a longer stay, there's more to the town than meets the eye.",
    },
    character: {
      eyebrow: "The Coastal Character of Odisha",
      title: "A Town Shaped by the Sea",
      paragraphs: [
        "Paradeep has a distinctive place on Odisha's coastline. Known for its major seaport, the town brings together maritime activity, coastal landscapes and the meeting of the Mahanadi River with the Bay of Bengal. Its beaches, lighthouse and waterfront viewpoints offer visitors different ways to experience this port town.",
        "For guests staying at Hotel Golden Anchor, these attractions offer an opportunity to discover more of Paradeep beyond the hotel.",
      ],
      facts: [
        { label: "Location", value: "Jagatsinghpur District, Odisha" },
        { label: "Coastline", value: "Bay of Bengal" },
        { label: "Known For", value: "Major Seaport & Coastal Landscapes" },
        { label: "Best Season", value: "October to February" },
      ],
    },
    mustVisit: {
      eyebrow: "Must-Visit Destinations",
      title: "Coastal Landmarks & Local Attractions",
      attractions: [
        {
          id: "sea-beach",
          eyebrow: "The Coastline Experience",
          title: "Paradeep Sea Beach",
          distance: "Approx. 800 m",
          description:
            "Paradeep Sea Beach offers a refreshing view of the Bay of Bengal, with a coastline that reflects the town's unique relationship with the sea. Enjoy a leisurely walk, take in the coastal scenery and watch ships in the distance.",
          highlights: [
            "Bay of Bengal coastline",
            "Beach walks and sea views",
            "Views of maritime activity",
            "Sunrise and sunset scenery",
          ],
          image: "/images/paradeep-sea-beach.jpg",
          imageAlt: "Sunset at Paradeep Sea Beach on the Bay of Bengal",
        },
        {
          id: "lighthouse",
          eyebrow: "A Beacon by the Sea",
          title: "Paradeep Lighthouse",
          distance: "Approx. 670 m",
          description:
            "Standing as a recognisable maritime landmark, Paradeep Lighthouse reflects the town's long-standing connection with shipping and navigation. It is an interesting stop for visitors who want to explore the maritime identity of Paradeep and enjoy views of the surrounding coastline.",
          highlights: [
            "A prominent maritime landmark",
            "Coastal and port views",
            "Lighthouse architecture",
            "A glimpse into maritime navigation",
          ],
          image: "/images/paradeep-lighthouse.jpg",
          imageAlt: "Paradeep Lighthouse surrounded by coastal greenery",
        },
        {
          id: "aquarium",
          eyebrow: "Discover the Marine World",
          title: "Marine Aquarium",
          distance: "Approx. 810 m",
          description:
            "Discover marine life at the Marine Aquarium in Paradeep. An interesting stop for families and curious visitors, the aquarium offers an opportunity to learn more about aquatic species and the marine environment along Odisha's coast.",
          highlights: [
            "Marine life displays",
            "An educational experience",
            "A family-friendly attraction",
            "An interesting stop for young visitors",
          ],
          image: "/images/paradeep-marine-aquarium.jpg",
          imageAlt: "Colourful marine life on display at Paradeep Marine Aquarium",
        },
        {
          id: "rock-beach",
          eyebrow: "The Ocean's Threshold",
          title: "Paradeep Rock Beach",
          distance: "Approx. 13 km",
          description:
            "Located in the Nehru Bangala area, Paradeep Rock Beach offers a different coastal experience with its rocky shoreline and views around the Mahanadi estuary. It is a scenic place to enjoy the sea breeze and observe the meeting of river and ocean landscapes.",
          highlights: [
            "Rocky coastal landscape",
            "Mahanadi estuary views",
            "Scenic photography spots",
            "A quieter coastal outing",
          ],
          image: "/images/paradeep-rock-beach.webp",
          imageAlt: "Rocky shoreline and coastal views at Paradeep Rock Beach",
        },
      ],
    },
    excursions: {
      eyebrow: "Beyond Paradeep",
      title: "Nature & Wildlife Excursions",
      items: [
        {
          id: "bhitarkanika",
          title: "Bhitarkanika National Park",
          description:
            "Bhitarkanika is known for its extensive mangrove forests, tidal waterways and rich wildlife. Explore its distinctive ecosystem through authorised boat excursions and discover one of Odisha's remarkable natural landscapes.",
          highlights: [
            "Mangrove forests",
            "Tidal creeks and waterways",
            "Saltwater crocodile habitat",
            "Birdlife and wetland biodiversity",
          ],
        },
        {
          id: "gahirmatha",
          title: "Gahirmatha Marine Sanctuary",
          description:
            "Gahirmatha is an ecologically significant coastal and marine habitat, particularly known for Olive Ridley sea turtles. Its importance as a nesting ground makes it one of Odisha's notable wildlife conservation areas.",
          highlights: [
            "Olive Ridley sea turtle habitat",
            "Coastal and marine biodiversity",
            "Important nesting ecosystem",
            "Conservation significance",
          ],
        },
      ],
      disclaimer:
        "These are longer excursions from Paradeep. Access to protected areas is regulated, and visits should be planned according to Forest Department permissions and seasonal conditions.",
    },
    experiences: {
      eyebrow: "Experience the Town",
      title: "Local Coastal Experiences",
      items: [
        {
          id: "nehru-bangala",
          title: "Nehru Bangala",
          description:
            "Explore the Nehru Bangala area for coastal viewpoints and the distinctive landscape around the Mahanadi river mouth. It offers a different perspective of Paradeep's coastline, where river and sea meet.",
        },
        {
          id: "fishing-harbour",
          title: "Paradeep Fishing Harbour",
          description:
            "The fishing harbour reflects another important part of life in Paradeep. As a working fishing hub, it offers insight into the fishing activity and livelihoods connected to the coast. Visitor access should be checked locally.",
        },
      ],
    },
    gallery: {
      eyebrow: "A Visual Journey",
      title: "See Paradeep Through Our Lens",
      intro:
        "Explore the coastline, landmarks, waterfront views and natural surroundings that give Paradeep its distinctive character.",
      categories: [
        "Beaches & Coastline",
        "Maritime Landmarks",
        "Nature & Wildlife",
        "Rock Beach & Coast",
      ],
      images: [
        {
          src: "/images/paradeep-sea-beach.jpg",
          alt: "Sunset at Paradeep Sea Beach on the Bay of Bengal",
          category: "Beaches & Coastline",
        },
        {
          src: "/images/paradeep-lighthouse.jpg",
          alt: "Paradeep Lighthouse surrounded by coastal greenery",
          category: "Maritime Landmarks",
        },
        {
          src: "/images/paradeep-marine-aquarium.jpg",
          alt: "Colourful marine life on display at Paradeep Marine Aquarium",
          category: "Nature & Wildlife",
        },
        {
          src: "/images/paradeep-rock-beach.webp",
          alt: "Rocky shoreline and coastal views at Paradeep Rock Beach",
          category: "Rock Beach & Coast",
        },
      ],
    },
    stay: {
      title: "Stay at Golden Anchor. Explore Paradeep.",
      body:
        "Make Hotel Golden Anchor your base for discovering the coastal attractions and local experiences of Paradeep. After a day of exploring, return to comfortable accommodation, dining and welcoming hospitality.",
      phone: "+91 73813 25555",
      email: "booking@hotelgoldenanchor.com",
      addressLines: [
        "Hotel Golden Anchor",
        "Officers Club Road, Madhuban, Paradeep, Odisha – 754142.",
      ],
    },
  },
};