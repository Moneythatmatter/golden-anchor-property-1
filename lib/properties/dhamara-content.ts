import type { PropertyContent } from "./types";

const base = `/${"dhamara"}`;

export const dhamaraContent: PropertyContent = {
  slug: "dhamara",
  site: {
    name: "Hotel Golden Anchor, Dhamara",
    tagline: "Dhamara · Coastal Calm",
    phone: "+91 78944 69168",
    email: "dhamara@hotelgoldenanchor.com",
    address: "Mauja Narasingha Prasad, Dhamara, Bhadrak, Odisha",
    logo: {
      src: "/images/logos/dhamara-logo.png",
      alt: "Hotel Golden Anchor, Dhamara",
      width: 1536,
      height: 1024,
      headerScale: 1.42,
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
    badge: "Hotel Golden Anchor, Dhamara",
    title: "A Legacy That Finds Its Way to",
    titleAccent: "Every Port.",
    subtitle:
      "Born from a vision shaped by life at sea, Hotel Golden Anchor set out to bring its tradition of hospitality to Odisha's port towns. Established in Dhamara in 2014, the property carries this vision forward, welcoming guests to another important coastal destination.",
    stats: [
      { value: "60", label: "Rooms" },
      { value: "1", label: "Dining Outlet" },
      { value: "On Site", label: "Gym Facility" },
    ],
    primaryCta: "Explore Rooms",
    secondaryCta: "Plan Your Stay",
    video: "/videos/dhamara.mp4",
  },
  features: [
    {
      stat: "60",
      statLabel: "Rooms",
      title: "Rooms",
      description: "Comfortable accommodation for business and leisure travellers.",
      icon: "bed",
    },
    {
      stat: "The Orchid",
      statLabel: "Dining",
      title: "Dining",
      description: "The in-house restaurant at Hotel Golden Anchor, Dhamara.",
      icon: "dining",
    },
    {
      stat: "Banquet Facilities",
      statLabel: "Events",
      title: "Events",
      description: "Spaces for celebrations, meetings and gatherings.",
      icon: "venue",
    },
    {
      stat: "Gymnasium",
      statLabel: "Recreation",
      title: "Recreation",
      description: "A place to maintain your fitness routine during your stay.",
      icon: "pool",
    },
  ],
  about: {
    intro:
      "Dhamara is a coastal destination shaped by its maritime identity, the development of Dhamra Port and the people whose lives and livelihoods are connected to the sea. It was in this setting that the vision of Hotel Golden Anchor found its next destination. Conceived in 1984 by two former Merchant Navy officers, the idea was to establish a place of hospitality in Odisha's port towns. With Paradeep as its original home, Golden Anchor carried this ambition forward to Dhamara in 2014, extending its presence to another important port on Odisha's coastline.",
    second:
      "Today, Hotel Golden Anchor, Dhamara welcomes port professionals, business travellers and guests visiting the Bhadrak region. Whether you arrive for work connected to Dhamra Port, a business visit or a personal occasion, the hotel brings together comfortable accommodation, dining and attentive hospitality.",
    quote: {
      text: "We are tied to the ocean. And when we go back to the sea, we are going back from whence we came.",
      author: "John F. Kennedy",
    },
    promise: {
      eyebrow: "Our Promise",
      title: "A Legacy of Hospitality.",
      titleAccent: "A Commitment to Comfort.",
      body: "At Hotel Golden Anchor, Dhamara, our promise is to make every stay comfortable and welcoming. With thoughtfully maintained accommodation, dining at The Orchid and spaces for gatherings, we bring together the essentials of a pleasant hotel experience with attentive hospitality.",
      highlights: [
        "Comfortable Accommodation",
        "Dining at The Orchid",
        "Celebration Venues",
        "Personalised Hospitality",
      ],
    },
  },
  rooms: {
    layout: "stacked",
    eyebrow: "Rooms",
    title: "Deluxe",
    titleAccent: "Room",
    intro:
      "A comfortable and welcoming space for guests visiting Dhamara, with essential modern amenities and a restful setting for business or leisure.",
    ctaLabel: "View Room Details & Tariff",
    list: [
      {
        id: "deluxe",
        label: "Deluxe",
        name: "Deluxe Room",
        price: "₹3,800 / Night",
        description:
          "A comfortable and welcoming space for guests visiting Dhamara, the Deluxe Room brings together essential modern amenities and a restful setting. Whether you are travelling for business or planning a stay in the region, it offers a convenient place to unwind.",
        amenities: [
          "Double Bed",
          "Attached Bathroom",
          "Wi-Fi",
          "Modern Amenities",
        ],
        image: "/images/dhamara-room.jpg",
        imageAlt: "Deluxe room at Hotel Golden Anchor, Dhamara",
      },
    ],
  },
  roomAmenities: [],
  dining: {
    eyebrow: "Dining",
    title: "The Orchid Restaurant",
    titleAccent: "Good Food, Warm Hospitality",
    body: "Enjoy a welcoming dining experience at The Orchid, the in-house restaurant at Hotel Golden Anchor, Dhamara. Whether you're joining us for a meal during your stay or visiting with family and colleagues, The Orchid offers a place to come together over good food.",
    meta: "Multi-Cuisine Dining | 7:30 AM – 11:00 PM",
    ctaLabel: "Explore Dining",
    image: "/images/dhamara-banquet-hall.jpg",
    imageAlt: "The Orchid restaurant and dining hall at Hotel Golden Anchor, Dhamara",
  },
  venues: {
    eyebrow: "Banquet & Event Spaces",
    title: "Spaces for Gatherings",
    titleAccent: "That Matter",
    body: "Bring people together at Hotel Golden Anchor, Dhamara. With banquet facilities available at the property, guests can plan celebrations, social gatherings and corporate occasions in a welcoming setting.",
    meta: "Banquet Facilities | Orchid | Outdoor Lawn",
    ctaLabel: "Plan Your Event",
    image: "/images/dhamara-banquet-hall.jpg",
    imageAlt: "Banquet hall dining setup at Hotel Golden Anchor, Dhamara",
    imageBadge: "Events & Meetings",
  },
  location: {
    eyebrow: "Positioned in Dhamara",
    title: "Well Connected to the",
    titleAccent: "Coastal Region of Bhadrak",
    intro:
      "Located at Mauja Narasingha Prasad, Hotel Golden Anchor offers convenient access to Dhamara's important landmarks, local places of interest and the wider coastal region of Odisha. Whether you're visiting for business or leisure, discover the places around Dhamara during your stay.",
    perksTitle: "Guest Facilities",
  },
  distances: [
    { place: "Maa Dhamarai Temple", distance: "10 mins" },
    { place: "Dhamra Port", distance: "8 mins" },
    { place: "Kanika Sea Beach", distance: "15 mins" },
    { place: "Maa Patana Mangala Temple", distance: "40 mins" },
    { place: "Chandbali", distance: "Approx. 35 mins" },
    { place: "Bhitarkanika National Park", distance: "Approx. 3 hrs" },
    { place: "Bhadrak Railway Station", distance: "Approx. 1 hr" },
    {
      place: "Biju Patnaik International Airport, Bhubaneswar",
      distance: "Approx. 3–4 hrs",
    },
  ],
  heritage: {
    eyebrow: "Discover Dhamara",
    title: "Explore the Coastal",
    titleAccent: "Character of Odisha",
    intro:
      "Dhamara is where coastal traditions, river landscapes and the natural wonders of Odisha come together. From revered temples and historic river ports to mangrove forests and wildlife sanctuaries, discover the experiences that make this region worth exploring.",
    items: [
      {
        tag: "The Guardian of the Coast",
        title: "Maa Dhamarai Temple",
        text: "Rooted in local folklore and coastal traditions, this revered shrine is dedicated to Maa Dhamarai, the presiding deity of the Dhamara region.",
      },
      {
        tag: "A Sacred Riverside Shrine",
        title: "Baba Akhandalamani Temple, Aradi",
        text: "Set along the banks of the Baitarani River, this important Shiva temple draws devotees to one of Bhadrak's well-known pilgrimage destinations.",
      },
      {
        tag: "Where the River Tells Its Story",
        title: "Chandbali",
        text: "Once an important trading port, Chandbali retains its riverside character through its boats, bustling markets and connection with the Baitarani River.",
      },
      {
        tag: "Into the Mangrove Wilderness",
        title: "Bhitarkanika National Park",
        text: "Explore a remarkable landscape of mangrove forests, winding tidal creeks, saltwater crocodiles and diverse birdlife.",
      },
      {
        tag: "Where the Turtles Return",
        title: "Gahirmatha Marine Sanctuary",
        text: "Known for its Olive Ridley sea turtle nesting grounds, Gahirmatha is an important part of Odisha's coastal and marine biodiversity.",
      },
      {
        tag: "A Place of Courage and Remembrance",
        title: "Raktatirtha Eram",
        text: "A significant memorial associated with India's freedom struggle, Eram offers visitors a glimpse into an important chapter of Odisha's history.",
      },
    ],
  },
  perks: [
    "Complimentary Wi-Fi",
    "Multi-Cuisine Dining",
    "Banquet Facilities",
    "Gymnasium",
    "Room Service",
    "Laundry Service",
    "Parking",
  ],
  testimonials: [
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
  ],
  aboutPage: {
    banner: {
      eyebrow: "Our Heritage",
      title: "A Legacy Extended to Dhamara",
      subtitle:
        "Established in 2014, Hotel Golden Anchor, Dhamara carries forward a vision of bringing warm hospitality to Odisha's port towns. With comfortable accommodation, dining and banquet facilities, it welcomes business and leisure travellers to this coastal region.",
      image: "/images/dhamara-hotel-hero.jpg",
      imageAlt: "Hotel Golden Anchor, Dhamara — exterior view of the property",
    },
    story: {
      eyebrow: "Our Story",
      title: "Welcome to Golden Anchor",
      titleAccent: "A Welcoming Address in Dhamara",
      paragraphs: [
        "Dhamara is a coastal destination shaped by maritime activity, port development and the communities connected to the sea. Hotel Golden Anchor became part of this landscape in 2014, extending a hospitality vision that first took shape in Paradeep.",
        "The idea behind Golden Anchor dates back to 1984, when two former Merchant Navy officers envisioned creating places of hospitality in Odisha's port towns. What began with the original property in Paradeep grew into a larger ambition: to establish a hotel at every port in Odisha. Dhamara became an important step in carrying that vision forward.",
        "Today, Hotel Golden Anchor, Dhamara brings together 60 rooms in the Deluxe category, The Orchid restaurant, banquet facilities and a gymnasium. Whether you're visiting for work connected to Dhamra Port, a business trip, a family visit or a special gathering, Golden Anchor offers a place to stay, dine and come together.",
      ],
    },
    facts: {
      eyebrow: "Property Facts",
      title: "Hotel at a Glance",
      rows: [
        { feature: "Year Established", details: "2014" },
        { feature: "Total Rooms", details: "60" },
        { feature: "Room Category", details: "Deluxe" },
        { feature: "Restaurant", details: "The Orchid" },
        { feature: "Banquet Facilities", details: "Banquet halls" },
        { feature: "Recreation", details: "Gymnasium" },
        {
          feature: "Location",
          details: "Mauja Narasingha Prasad, Dhamara, Bhadrak, Odisha",
        },
      ],
    },
    philosophy: {
      eyebrow: "Our Philosophy",
      title: "What Makes a Stay at Golden Anchor",
      intro:
        "A stay at Hotel Golden Anchor, Dhamara can mean different things to different guests. For some, it's a convenient base for work around Dhamra Port. For others, it's a comfortable stop while exploring the Bhadrak region, a meal at The Orchid or a gathering with people who matter. We've brought together the essential spaces and facilities to make room for these experiences.",
      pillars: [
        {
          title: "Comfort",
          description:
            "With 60 Deluxe Rooms, the hotel offers a welcoming place to settle in after a day of work, travel or exploring Dhamara.",
        },
        {
          title: "Dine",
          description:
            "Enjoy a meal at The Orchid, the hotel's in-house restaurant, offering guests a convenient place to dine during their stay.",
        },
        {
          title: "Celebrate",
          description:
            "Our banquet facilities provide spaces for celebrations, social gatherings and business events.",
        },
        {
          title: "Enjoy",
          description:
            "Make time for yourself during your stay with access to the hotel's gymnasium.",
        },
      ],
    },
    location: {
      eyebrow: "Location",
      title: "Find Us in Dhamara",
      intro:
        "Situated at Mauja Narasingha Prasad in Dhamara, Hotel Golden Anchor offers a convenient address for guests visiting the port region and other parts of Bhadrak district. Its location provides a base for exploring the area's coastal landmarks, temples and natural surroundings.",
    },
    cta: {
      title: "Make Golden Anchor Your Address in Dhamara",
      subtitle:
        "Whether you're visiting for business, spending time in the Bhadrak region or planning a special occasion, Hotel Golden Anchor offers a welcoming place to stay. We look forward to being part of your time in Dhamara.",
      primaryCta: "Explore Our Rooms",
      secondaryCta: "Call Us to Reserve",
      contact: {
        phone: "+91 78944 69168",
        email: "dhamara@hotelgoldenanchor.com",
      },
    },
  },
  roomsPage: {
    banner: {
      eyebrow: "Accommodations",
      title: "A Comfortable Stay in Dhamara",
      subtitle:
        "Whether you're visiting for work connected to Dhamra Port, a business trip or a personal occasion, find a welcoming place to stay at Hotel Golden Anchor, Dhamara.",
    },
    intro: {
      eyebrow: "Choose Your Haven",
      title: "Explore Our Accommodations",
      body:
        "With 60 Deluxe Rooms, Hotel Golden Anchor, Dhamara offers comfortable accommodation for guests visiting the port region and the wider Bhadrak district. Each room provides a welcoming space to settle in, unwind and enjoy a pleasant stay.",
    },
    rooms: [
      {
        id: "deluxe",
        tagline: "A Comfortable Stay for Every Visit",
        name: "Deluxe Room",
        bedType: "Double Bed",
        occupancy: "2 Guests",
        tariff: "₹3,800 per night",
        description:
          "The Deluxe Room at Hotel Golden Anchor, Dhamara offers a welcoming setting for guests visiting the region for business or leisure. Thoughtfully equipped with essential comforts, it provides a relaxing space to unwind after a day of work, travel or exploration.",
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
        ],
        image: "/images/dhamara-room.jpg",
        imageAlt: "Deluxe room at Hotel Golden Anchor, Dhamara",
      },
    ],
    facilities: {
      eyebrow: "Facilities & Services",
      title: "Everything You Need for a Comfortable Stay",
      intro:
        "A comfortable stay goes beyond the room. At Hotel Golden Anchor, Dhamara, guests can enjoy dining at The Orchid, access to the gymnasium and banquet facilities for gatherings and special occasions. The hotel's facilities bring together essential conveniences for a pleasant and welcoming experience.",
      groups: [
        {
          title: "In-Room Essentials",
          items: [
            "Comfortable Double Bed",
            "LED Television",
            "Mini Fridge",
            "Attached Bathroom",
          ],
        },
        {
          title: "Guest Services",
          items: [
            "Complimentary Breakfast",
            "High-Speed Wi-Fi",
            "Daily Housekeeping",
            "Newspaper on Request",
          ],
        },
        {
          title: "Dining & Recreation",
          items: ["The Orchid Restaurant", "Gymnasium", "Yoga"],
        },
        {
          title: "Events & Gatherings",
          items: [
            "Banquet Facilities",
            "Social Gatherings",
            "Wedding Celebrations",
            "Corporate Events",
          ],
        },
      ],
      footnote:
        "Additional services and arrangements can be discussed with the hotel team.",
    },
    reserve: {
      eyebrow: "Reserve Your Stay",
      title: "Your Dhamara Stay Begins at",
      titleAccent: "Golden Anchor",
      subtitle:
        "With 60 Deluxe Rooms, an in-house restaurant and banquet facilities, Hotel Golden Anchor offers a welcoming place to stay for guests visiting Dhamara.",
      line2: "Rooms starting from ₹3,800 per night.",
      primaryCta: "Book Directly with Hotel Golden Anchor",
      secondaryCta: "Call Us to Reserve",
      contactHeading: "Hotel Golden Anchor, Dhamara",
      contact: {
        reservationsLabel: "Phone",
        phone: "+91 78944 69168",
        emailLabel: "Email",
        email: "dhamara@hotelgoldenanchor.com",
        locationLabel: "Address",
        addressLines: ["Mauja Narasingha Prasad, Dhamara, Bhadrak, Odisha"],
      },
      footerLinks: [
        { href: `${base}/about`, label: "About Us" },
        { href: `${base}/rooms`, label: "Rooms" },
        { href: `${base}/dining`, label: "Dining" },
        { href: `${base}/venues`, label: "Events & Banquets" },
        { href: `${base}/discover`, label: "Discover Dhamara" },
      ],
    },
  },
  diningPage: {
    banner: {
      eyebrow: "Culinary Excellence",
      title: "A Taste of Good Hospitality",
      subtitle:
        "Dining at Hotel Golden Anchor, Dhamara brings together good food and warm hospitality. Whether you're staying with us or visiting for a meal, The Orchid offers a welcoming place to dine during your time in Dhamara.",
    },
    restaurants: {
      eyebrow: "Our Restaurant",
      title: "Dining at Golden Anchor",
      list: [
        {
          id: "orchid",
          name: "The Orchid",
          tagline: "A Welcoming Place to Dine",
          description:
            "The Orchid is the in-house restaurant at Hotel Golden Anchor, Dhamara. Offering guests a convenient dining option within the property, it is a comfortable place to enjoy a meal during your stay, whether you're visiting for business or leisure.",
          cuisines: "Indian | Chinese | Continental",
          cta: "Reserve Your Table",
          ctaHref: "contact",
          image: "/images/dhamara-banquet-hall.jpg",
          imageAlt: "The Orchid restaurant and dining hall at Hotel Golden Anchor, Dhamara",
        },
      ],
    },
    gallery: {
      eyebrow: "A Visual Taste",
      title: "A Look Inside Our Dining Space",
      intro:
        "Explore The Orchid, its interiors, table settings and the dining experience at Hotel Golden Anchor, Dhamara.",
      images: [
        {
          src: "/images/dhamara-banquet-hall.jpg",
          alt: "Dining hall at The Orchid, Hotel Golden Anchor, Dhamara",
        },
        {
          src: "/images/dhamara-dining-chicken-lollipops.jpg",
          alt: "Chicken lollipops and appetisers at The Orchid",
        },
        {
          src: "/images/dhamara-dining-tandoori.jpg",
          alt: "Tandoori specialties with fresh garnishes",
        },
        {
          src: "/images/dhamara-dining-grilled-fish.jpg",
          alt: "Grilled fish and chef’s plating at Golden Anchor",
        },
      ],
    },
    reserve: {
      eyebrow: "Reserve Your Table",
      title: "Make Time for a Good Meal",
      subtitle:
        "Whether you're staying with us or visiting for a meal, The Orchid welcomes you to dine at Hotel Golden Anchor, Dhamara. For table enquiries and dining-related information, get in touch with our team.",
      contact: {
        phoneLabel: "Call for Enquiries",
        phone: "+91 78944 69168",
        emailLabel: "Email",
        email: "dhamara@hotelgoldenanchor.com",
        locationLabel: "Location",
        address:
          "Hotel Golden Anchor, Mauja Narasingha Prasad, Dhamara, Bhadrak, Odisha.",
      },
    },
  },
  discoverPage: {
    banner: {
      eyebrow: "Discover Dhamara",
      title: "A Coastal Region with Stories to Explore",
      subtitle:
        "From its maritime roots and riverside settlements to ancient temples and remarkable natural habitats, Dhamara offers visitors a glimpse into a distinctive part of Odisha's coastline. Whether you're here for business or a longer stay, take the opportunity to discover the stories, landscapes and experiences of the region.",
    },
    character: {
      eyebrow: "The Coastal Character of Odisha",
      title: "A Region Shaped by the Sea",
      paragraphs: [
        "Dhamara has a distinctive place along Odisha's northern coastline. Its identity is closely connected to the sea, the development of Dhamra Port and the communities whose lives have been shaped by maritime activity. Beyond its port, the surrounding region offers a mix of cultural landmarks, riverside destinations and rich natural ecosystems.",
        "For guests staying at Hotel Golden Anchor, these destinations offer an opportunity to explore more of Dhamara and the wider Bhadrak region.",
      ],
      facts: [
        { label: "Location", value: "Bhadrak District, Odisha" },
        { label: "Coastal Setting", value: "Northern Odisha coastline" },
        {
          label: "Known For",
          value: "Dhamra Port, Coastal Heritage & Natural Ecosystems",
        },
        { label: "Best Season", value: "October to February" },
      ],
    },
    mustVisit: {
      eyebrow: "Must-Visit Destinations",
      title: "Temples, Heritage & Local Attractions",
      attractions: [
        {
          id: "dhamarai-temple",
          eyebrow: "The Guardian of the Coast",
          title: "Maa Dhamarai Temple",
          distance: "Approx. 10 mins",
          description:
            "Rooted in local folklore and coastal traditions, Maa Dhamarai Temple is dedicated to Maa Dhamarai, the revered deity associated with the Dhamara region. The shrine reflects the area's cultural and spiritual connection with the sea and the communities that depend on it.",
          highlights: [
            "A revered local shrine",
            "Traditions connected to coastal life",
            "Local folklore and religious heritage",
            "An opportunity to experience regional culture",
          ],
          image: "/images/dhamara-dhamarai-temple.jpg",
          imageAlt: "Maa Dhamarai Temple near Dhamara, Odisha",
        },
        {
          id: "akhandalamani",
          eyebrow: "A Sacred Riverside Shrine",
          title: "Baba Akhandalamani Temple, Aradi",
          distance: "Aradi, Bhadrak district",
          description:
            "Situated along the banks of the Baitarani River, Baba Akhandalamani Temple is an important pilgrimage destination in Bhadrak district. Dedicated to Lord Shiva, the temple attracts devotees and visitors seeking to experience one of the region's significant religious landmarks.",
          highlights: [
            "A prominent Shiva temple",
            "Riverside setting along the Baitarani",
            "Religious and cultural significance",
            "A popular pilgrimage destination",
          ],
          image: "/images/dhamara-akhandalamani-temple.jpg",
          imageAlt: "Baba Akhandalamani Temple at Aradi, Bhadrak district",
        },
        {
          id: "chandbali",
          eyebrow: "Where the River Tells Its Story",
          title: "Chandbali",
          distance: "Approx. 35 mins",
          description:
            "Once an important trading port, Chandbali retains its connection with the river through its boats, riverside settlements and local markets. Its setting along the Baitarani offers visitors a glimpse into the region's trading history and everyday life along the waterways.",
          highlights: [
            "Historic trading-port identity",
            "Riverside landscapes",
            "Local markets and boat activity",
            "A glimpse into regional river culture",
          ],
          image: "/images/dhamara-port-coast.jpg",
          imageAlt: "Coastal port and maritime activity near the Dhamara region",
        },
      ],
    },
    excursions: {
      eyebrow: "Beyond Dhamara",
      title: "Nature & Wildlife Excursions",
      items: [
        {
          id: "bhitarkanika",
          title: "Bhitarkanika National Park",
          description:
            "Bhitarkanika is one of Odisha's remarkable natural landscapes, known for its extensive mangrove forests, tidal creeks and diverse wildlife. Explore its distinctive ecosystem through authorised boat excursions and discover a habitat that supports saltwater crocodiles, migratory birds and other wildlife.",
          highlights: [
            "Mangrove forests",
            "Tidal creeks and waterways",
            "Saltwater crocodile habitat",
            "Birdlife and wetland biodiversity",
          ],
          image: "/images/dhamara-bhitarkanika.jpg",
          imageAlt: "Forest pathway at Bhitarkanika National Park, Odisha",
        },
        {
          id: "gahirmatha",
          title: "Gahirmatha Marine Sanctuary",
          description:
            "Gahirmatha is an ecologically significant coastal and marine habitat, particularly known for its Olive Ridley sea turtle nesting grounds. Its importance to marine conservation makes it one of Odisha's notable natural destinations.",
          highlights: [
            "Olive Ridley sea turtle habitat",
            "Coastal and marine biodiversity",
            "Important nesting ecosystem",
            "Marine conservation significance",
          ],
          image: "/images/dhamara-wildlife-sanctuary.webp",
          imageAlt: "Wildlife sanctuary entrance in the forests of coastal Odisha",
        },
      ],
      disclaimer:
        "Bhitarkanika and Gahirmatha are longer excursions from Dhamara. Access to protected areas is regulated, and visits should be planned according to Forest Department permissions, seasonal conditions and local travel arrangements.",
    },
    experiences: {
      eyebrow: "Experience the Region",
      title: "Local Cultural & Maritime Experiences",
      items: [
        {
          id: "dhamra-port",
          title: "Dhamra Port",
          description:
            "Dhamra Port is an important part of the region's contemporary identity and its connection with maritime trade. Its development has shaped the surrounding area, making it a significant landmark for understanding Dhamara's role in Odisha's coastal and industrial landscape. Port access is subject to operational and security restrictions. Visitors should not assume public entry is permitted.",
          image: "/images/dhamara-port-coast.jpg",
          imageAlt: "Dhamra Port and coastal maritime activity near Dhamara",
        },
        {
          id: "baitarani-river",
          title: "Baitarani River",
          description:
            "The Baitarani River is an important part of the region's natural and cultural landscape. Its banks, riverside settlements and connection with places such as Aradi and Chandbali offer visitors a different perspective on life in this part of Odisha.",
          image: "/images/dhamara-akhandalamani-temple.jpg",
          imageAlt: "Riverside landmarks along the Baitarani River, Bhadrak district",
        },
      ],
    },
    gallery: {
      eyebrow: "A Visual Journey",
      title: "See Dhamara Through Our Lens",
      intro:
        "Explore the temples, riverside landscapes, coastal surroundings and natural habitats that give Dhamara and the wider Bhadrak region their distinctive character.",
      categories: [
        "Temples & Heritage",
        "Rivers & Coastal Landscapes",
        "Nature & Wildlife",
        "Maritime & Local Experiences",
      ],
      images: [
        {
          src: "/images/dhamara-dhamarai-temple.jpg",
          alt: "Maa Dhamarai Temple near Dhamara, Odisha",
          category: "Temples & Heritage",
        },
        {
          src: "/images/dhamara-akhandalamani-temple.jpg",
          alt: "Baba Akhandalamani Temple at Aradi, Bhadrak district",
          category: "Rivers & Coastal Landscapes",
        },
        {
          src: "/images/dhamara-bhitarkanika.jpg",
          alt: "Forest pathway at Bhitarkanika National Park, Odisha",
          category: "Nature & Wildlife",
        },
        {
          src: "/images/dhamara-port-coast.jpg",
          alt: "Coastal port and maritime landscapes of the region",
          category: "Maritime & Local Experiences",
        },
      ],
    },
    stay: {
      title: "Stay at Golden Anchor. Explore the Region.",
      body:
        "Make Hotel Golden Anchor your base for discovering Dhamara and the wider Bhadrak region. Whether your visit brings you here for business, a cultural exploration or a nature excursion, return to comfortable accommodation, in-house dining and welcoming hospitality.",
      phone: "+91 78944 69168",
      email: "dhamara@hotelgoldenanchor.com",
      addressLines: [
        "Hotel Golden Anchor",
        "Mauja Narasingha Prasad, Dhamara, Bhadrak, Odisha.",
      ],
    },
  },
  venuesPage: {
    banner: {
      eyebrow: "Our Venues",
      title: "Spaces to Bring People Together",
      subtitle:
        "From family celebrations and social gatherings to business events, Hotel Golden Anchor, Dhamara offers banquet facilities for occasions that deserve a welcoming setting.",
    },
    intro: {
      eyebrow: "Celebrations & Gatherings",
      title: "Spaces for Every Occasion",
      body:
        "Whether you're planning a family function, a special celebration or a professional gathering, Hotel Golden Anchor, Dhamara offers banquet facilities to bring your guests together. With dedicated spaces for events, the hotel provides a convenient venue for occasions in the Dhamara region.",
    },
    spaces: [
      {
        id: "banquet-halls",
        eyebrow: "The Banquet Halls",
        title: "A Setting for Your Special Gatherings",
        capacity: "Dedicated banquet halls",
        description:
          "Hotel Golden Anchor, Dhamara offers banquet halls for celebrations, social occasions and professional events. Whether it's a family function, a wedding-related gathering or a corporate event, our team can help you plan an occasion suited to your requirements.",
        idealFor: [
          "Wedding Functions",
          "Receptions",
          "Birthday Celebrations",
          "Corporate Meetings",
          "Social Gatherings",
          "Family Functions",
        ],
        cta: "Enquire Now",
        image: "/images/dhamara-banquet-hall.jpg",
        imageAlt: "Banquet hall dining setup at Hotel Golden Anchor, Dhamara",
      },
    ],
    gallery: {
      eyebrow: "A Closer Look",
      title: "Explore Our Event Spaces",
      intro:
        "Take a look at the banquet halls and event arrangements at Hotel Golden Anchor, Dhamara. Browse the gallery to explore the spaces and find a setting for your occasion.",
      images: [
        {
          src: "/images/dhamara-banquet-hall.jpg",
          alt: "Banquet hall at Hotel Golden Anchor, Dhamara",
        },
        {
          src: "/images/paradeep-outdoor-lawn.webp",
          alt: "Outdoor lawn for events at Hotel Golden Anchor",
        },
      ],
    },
    plan: {
      eyebrow: "Plan Your Event",
      title: "Let's Bring Your Gathering Together",
      subtitle:
        "Planning a wedding function, reception, corporate meeting or family celebration in Dhamara? Get in touch with Hotel Golden Anchor to discuss your event requirements and learn more about the available banquet facilities.",
      cta: "Enquire Now",
      contact: {
        phoneLabel: "Events & Reservations",
        phone: "+91 78944 69168",
        emailLabel: "Email",
        email: "dhamara@hotelgoldenanchor.com",
        locationLabel: "Location",
        address:
          "Hotel Golden Anchor, Mauja Narasingha Prasad, Dhamara, Bhadrak, Odisha.",
      },
    },
  },
  ctaBanner: {
    title: "Your Dhamara Stay Begins at",
    titleAccent: "Golden Anchor",
    line1:
      "With 60 Deluxe Rooms, an in-house restaurant and banquet facilities, Hotel Golden Anchor offers a welcoming place to stay for guests visiting Dhamara.",
    line2: "Rooms starting from ₹3,800 per night.",
    primaryCta: "Book Directly with Hotel Golden Anchor",
    secondaryCta: "Call Us to Reserve",
  },
};