export type PropertyType =
  | "Villa"
  | "House"
  | "Estate"
  | "Penthouse"
  | "Residence";

export interface Agent {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  portrait: string;
  socials: { label: string; href: string }[];
}

export interface Property {
  slug: string;
  name: string;
  location: string;
  city: string;
  region: string;
  price: number;
  priceLabel: string;
  type: PropertyType;
  status: "For Sale" | "New Listing" | "Off Market";
  beds: number;
  baths: number;
  area: number;
  yearBuilt: number;
  featured: boolean;
  listedDaysAgo: number;
  cover: string;
  gallery: string[];
  summary: string;
  description: string[];
  highlights: string[];
  amenities: string[];
  agentId: string;
}

const photo = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const heroImage = photo("1613490493576-7fde63acd811", 2200);

export const agents: Agent[] = [
  {
    id: "daniel-morgan",
    name: "Daniel Morgan",
    role: "Managing Director",
    phone: "(555) 246-7890",
    email: "daniel@horizonproperties.com",
    portrait: photo("1560250097-0b93528c311a", 900),
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "Email", href: "mailto:daniel@horizonproperties.com" },
    ],
  },
  {
    id: "olivia-carter",
    name: "Olivia Carter",
    role: "Luxury Property Advisor",
    phone: "(555) 246-7891",
    email: "olivia@horizonproperties.com",
    portrait: photo("1573497019940-1c28c88b4f3e", 900),
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "Email", href: "mailto:olivia@horizonproperties.com" },
    ],
  },
  {
    id: "james-wilson",
    name: "James Wilson",
    role: "Investment Consultant",
    phone: "(555) 246-7892",
    email: "james@horizonproperties.com",
    portrait: photo("1507003211169-0a1dd7228f2d", 900),
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "Email", href: "mailto:james@horizonproperties.com" },
    ],
  },
  {
    id: "sophia-bennett",
    name: "Sophia Bennett",
    role: "Senior Property Specialist",
    phone: "(555) 246-7893",
    email: "sophia@horizonproperties.com",
    portrait: photo("1580489944761-15a19d654956", 900),
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "Email", href: "mailto:sophia@horizonproperties.com" },
    ],
  },
];

export const getAgent = (id: string) =>
  agents.find((agent) => agent.id === id) ?? agents[0];

export const properties: Property[] = [
  {
    slug: "lakeside-modern-villa",
    name: "Lakeside Modern Villa",
    location: "Austin, Texas, USA",
    city: "Austin",
    region: "Texas",
    price: 2350000,
    priceLabel: "$2.35 Million",
    type: "Villa",
    status: "For Sale",
    beds: 5,
    baths: 4,
    area: 4620,
    yearBuilt: 2021,
    featured: true,
    listedDaysAgo: 12,
    cover: photo("1564013799919-ab600027ffc6"),
    gallery: [
      photo("1564013799919-ab600027ffc6"),
      photo("1512918728675-ed5a9ecdebfd"),
      photo("1600607687939-ce8a6c25118c"),
      photo("1600566753086-00f18fb6b3ea"),
      photo("1600210492486-724fe5c67fb0"),
      photo("1600047509782-20d39509f26d"),
    ],
    summary:
      "A cantilevered lakefront villa where floor-to-ceiling glass dissolves the boundary between living space and water.",
    description: [
      "Set on a quiet stretch of Lake Austin, this villa was designed around a single idea: uninterrupted water views from every principal room. Floor-to-ceiling glazing wraps the main living level, framing the lake and the mature oak canopy beyond.",
      "Interiors pair warm European oak, honed limestone and burnished brass with a restrained, gallery-like calm. The lower level opens to a resort-style terrace with a 20-metre infinity pool, an outdoor kitchen and a private dock.",
    ],
    highlights: [
      "40 ft of private lake frontage",
      "Infinity pool and sun terrace",
      "Custom European oak kitchen",
      "Primary suite with private terrace",
      "Heated limestone floors",
      "Two-car garage with EV charging",
    ],
    amenities: [
      "Infinity Pool",
      "Private Dock",
      "Wine Cellar",
      "Home Cinema",
      "Smart Home System",
      "Landscaped Gardens",
      "Outdoor Kitchen",
      "EV Charging",
    ],
    agentId: "olivia-carter",
  },
  {
    slug: "pacific-glass-house",
    name: "Pacific Glass House",
    location: "Malibu, California, USA",
    city: "Malibu",
    region: "California",
    price: 4800000,
    priceLabel: "$4.8 Million",
    type: "House",
    status: "For Sale",
    beds: 4,
    baths: 5,
    area: 5380,
    yearBuilt: 2019,
    featured: true,
    listedDaysAgo: 6,
    cover: photo("1600596542815-ffad4c1539a9"),
    gallery: [
      photo("1600596542815-ffad4c1539a9"),
      photo("1600573472550-8090b5e0745e"),
      photo("1600585154526-990dced4db0d"),
      photo("1502672260266-1c1ef2d93688"),
    ],
    summary:
      "A glass-and-travertine residence on the Malibu bluffs, oriented to the Pacific horizon.",
    description: [
      "Perched above the Pacific, Pacific Glass House is a study in transparency and restraint. Three stacked volumes step down the bluff, each opening onto a terrace that faces the water.",
      "Travertine, white oak and blackened steel run throughout. The kitchen opens to a sheltered courtyard, while the primary suite occupies the upper level with an outdoor shower and a private viewing deck.",
    ],
    highlights: [
      "Unobstructed ocean views",
      "Three tiered terraces",
      "Chef's kitchen with butler's pantry",
      "Primary suite with viewing deck",
      "Solar array and battery storage",
      "Gated motor court",
    ],
    amenities: [
      "Ocean Views",
      "Infinity Pool",
      "Spa & Sauna",
      "Gym & Wellness Suite",
      "Wine Cellar",
      "Smart Home System",
      "Guest House",
      "EV Charging",
    ],
    agentId: "daniel-morgan",
  },
  {
    slug: "desert-horizon-estate",
    name: "Desert Horizon Estate",
    location: "Scottsdale, Arizona, USA",
    city: "Scottsdale",
    region: "Arizona",
    price: 3150000,
    priceLabel: "$3.15 Million",
    type: "Estate",
    status: "For Sale",
    beds: 6,
    baths: 6,
    area: 7120,
    yearBuilt: 2018,
    featured: true,
    listedDaysAgo: 21,
    cover: photo("1600585154340-be6161a56a0c"),
    gallery: [
      photo("1600585154340-be6161a56a0c"),
      photo("1600566753190-17f0baa2a6c3"),
      photo("1600607688969-a5bfcd646154"),
      photo("1600047509358-9dc75507daeb"),
      photo("1493809842364-78817add7ffb"),
    ],
    summary:
      "Low-slung desert architecture with a central courtyard, mountain views and a resort-grade pool.",
    description: [
      "Desert Horizon Estate borrows its geometry from the Sonoran foothills: long horizontals, deep shade and a courtyard that gathers the whole house around it.",
      "Walls of glass pocket away entirely, joining the great room to the terrace, the fire lounge and a 25-metre pool. A separate casita provides generous guest accommodation with its own entrance.",
    ],
    highlights: [
      "Panoramic mountain views",
      "Central courtyard with fire lounge",
      "25-metre pool and spa",
      "Detached two-bedroom casita",
      "Outdoor kitchen and dining pavilion",
      "Four-car garage",
    ],
    amenities: [
      "Pool & Spa",
      "Casita",
      "Outdoor Kitchen",
      "Fire Lounge",
      "Gym & Wellness Suite",
      "Wine Cellar",
      "Smart Home System",
      "Landscaped Gardens",
    ],
    agentId: "james-wilson",
  },
  {
    slug: "oceanfront-residence",
    name: "Oceanfront Residence",
    location: "Miami, Florida, USA",
    city: "Miami",
    region: "Florida",
    price: 5200000,
    priceLabel: "$5.2 Million",
    type: "Residence",
    status: "New Listing",
    beds: 4,
    baths: 4,
    area: 4100,
    yearBuilt: 2022,
    featured: true,
    listedDaysAgo: 3,
    cover: photo("1512917774080-9991f1c4c750"),
    gallery: [
      photo("1512917774080-9991f1c4c750"),
      photo("1600563438938-a9a27216b4f5"),
      photo("1600121848594-d8644e57abab"),
      photo("1522708323590-d24dbb6b0267"),
      photo("1613977257363-707ba9348227"),
    ],
    summary:
      "Direct ocean access, a wraparound terrace and interiors tuned for entertaining at any hour.",
    description: [
      "With 60 feet of private beach frontage, this residence is built for the way Miami actually lives: outdoors, late, and with company. Sliding walls of glass retract across the entire living level.",
      "The kitchen is a full catering setup, the media lounge converts to a sixth bedroom, and the rooftop terrace includes a plunge pool with an uninterrupted view of the Atlantic.",
    ],
    highlights: [
      "60 ft of private beach",
      "Wraparound entertaining terrace",
      "Rooftop plunge pool",
      "Catering kitchen and service entry",
      "Storm-rated glazing throughout",
      "Two covered parking bays",
    ],
    amenities: [
      "Private Beach Access",
      "Rooftop Pool",
      "Summer Kitchen",
      "Home Cinema",
      "Gym & Wellness Suite",
      "Smart Home System",
      "Staff Quarters",
      "Private Elevator",
    ],
    agentId: "sophia-bennett",
  },
  {
    slug: "modern-hillside-retreat",
    name: "Modern Hillside Retreat",
    location: "Los Angeles, California, USA",
    city: "Los Angeles",
    region: "California",
    price: 3750000,
    priceLabel: "$3.75 Million",
    type: "Villa",
    status: "For Sale",
    beds: 4,
    baths: 4,
    area: 3980,
    yearBuilt: 2020,
    featured: true,
    listedDaysAgo: 34,
    cover: photo("1568605114967-8130f3a36994"),
    gallery: [
      photo("1568605114967-8130f3a36994"),
      photo("1600585154084-4e5fe7c39198"),
      photo("1600607688960-e095ff83135c"),
      photo("1600210491369-e753d80a41f3"),
      photo("1600573472592-401b489a3cdc"),
    ],
    summary:
      "A terraced hillside villa above the city, with a lap pool that appears to float over the canyon.",
    description: [
      "Tucked into a canyon ridge, this villa is arranged as a series of terraces that step down toward the view. Each level has its own outdoor room, screened by olive trees and native grasses.",
      "The main pavilion holds the living, dining and kitchen spaces beneath a single floating roof. A cantilevered lap pool reads as a sheet of water against the horizon.",
    ],
    highlights: [
      "Cantilevered lap pool",
      "Canyon and city views",
      "Four private terraces",
      "Floating-roof great room",
      "Outdoor fireplace lounge",
      "Two-car garage plus motor court",
    ],
    amenities: [
      "Lap Pool",
      "Outdoor Fireplace",
      "Wine Cellar",
      "Home Cinema",
      "Gym & Wellness Suite",
      "Landscaped Gardens",
      "Smart Home System",
      "EV Charging",
    ],
    agentId: "olivia-carter",
  },
  {
    slug: "palm-garden-residence",
    name: "Palm Garden Residence",
    location: "Beverly Hills, California, USA",
    city: "Beverly Hills",
    region: "California",
    price: 6400000,
    priceLabel: "$6.4 Million",
    type: "Residence",
    status: "For Sale",
    beds: 6,
    baths: 7,
    area: 8250,
    yearBuilt: 2017,
    featured: true,
    listedDaysAgo: 48,
    cover: photo("1600047509807-ba8f99d2cdde"),
    gallery: [
      photo("1600047509807-ba8f99d2cdde"),
      photo("1600566752355-35792bedcfea"),
      photo("1560448204-e02f11c3d0e2"),
      photo("1554995207-c18c203602cb"),
      photo("1505873242700-f289a29e1e0f"),
    ],
    summary:
      "A classic Beverly Hills estate reimagined with contemporary interiors and a palm-lined garden.",
    description: [
      "Behind a hedge of mature palms, this estate opens into a sequence of formal and informal rooms that feel both grand and quietly liveable.",
      "The garden is the centrepiece: a long reflecting pool, a lawn framed by olive trees and a pavilion with its own kitchen. Below, a wellness level holds a gym, sauna and treatment room.",
    ],
    highlights: [
      "Palm-lined formal garden",
      "Reflecting pool and pavilion",
      "Wellness level with sauna",
      "Panelled library",
      "Staff suite and service wing",
      "Gated motor court for six cars",
    ],
    amenities: [
      "Pool & Pavilion",
      "Spa & Sauna",
      "Gym & Wellness Suite",
      "Wine Cellar",
      "Home Cinema",
      "Private Elevator",
      "Staff Quarters",
      "Landscaped Gardens",
    ],
    agentId: "daniel-morgan",
  },
  {
    slug: "contemporary-lake-house",
    name: "Contemporary Lake House",
    location: "Lake Tahoe, Nevada, USA",
    city: "Lake Tahoe",
    region: "Nevada",
    price: 2950000,
    priceLabel: "$2.95 Million",
    type: "House",
    status: "For Sale",
    beds: 5,
    baths: 4,
    area: 4460,
    yearBuilt: 2016,
    featured: true,
    listedDaysAgo: 62,
    cover: photo("1580587771525-78b9dba3b914"),
    gallery: [
      photo("1580587771525-78b9dba3b914"),
      photo("1449844908441-8829872d2607"),
      photo("1518780664697-55e3ad937233"),
      photo("1560518883-ce09059eeffa"),
      photo("1523217582562-09d0def993a6"),
    ],
    summary:
      "Timber, stone and glass on the north shore — a year-round house built for snow and summer alike.",
    description: [
      "Designed for a family that skis in February and swims in July, this house pairs a warm timber interior with a robust stone base that meets the shoreline.",
      "The great room is anchored by a double-sided fireplace, and the lakeside deck steps down to a private pier. A heated boot room and equipment store keep winter mornings civilised.",
    ],
    highlights: [
      "Private pier and boat mooring",
      "Double-sided stone fireplace",
      "Heated boot room and gear store",
      "Lakeside deck with hot tub",
      "Radiant heated floors",
      "Oversized two-car garage",
    ],
    amenities: [
      "Private Pier",
      "Hot Tub",
      "Outdoor Fireplace",
      "Wine Cellar",
      "Gym & Wellness Suite",
      "Landscaped Gardens",
      "Smart Home System",
      "EV Charging",
    ],
    agentId: "james-wilson",
  },
  {
    slug: "architectural-downtown-penthouse",
    name: "Architectural Downtown Penthouse",
    location: "Austin, Texas, USA",
    city: "Austin",
    region: "Texas",
    price: 1850000,
    priceLabel: "$1.85 Million",
    type: "Penthouse",
    status: "New Listing",
    beds: 3,
    baths: 3,
    area: 2740,
    yearBuilt: 2023,
    featured: false,
    listedDaysAgo: 9,
    cover: photo("1600607687920-4e2a09cf159d"),
    gallery: [
      photo("1600607687920-4e2a09cf159d"),
      photo("1560185007-cde436f6a4d0"),
      photo("1560184897-ae75f418493e"),
      photo("1600607686527-6fb886090705"),
    ],
    summary:
      "A full-floor penthouse with a 90-foot terrace above the downtown skyline.",
    description: [
      "Occupying the entire twenty-fourth floor, this penthouse is wrapped in glass on three sides and opens onto a 90-foot terrace with an outdoor kitchen and fire table.",
      "Interiors are deliberately spare: white plaster, pale oak and a single monolithic kitchen island. Building amenities include a residents' lounge, lap pool and concierge.",
    ],
    highlights: [
      "Full-floor private lift lobby",
      "90 ft wraparound terrace",
      "Skyline views on three sides",
      "Concierge and residents' lounge",
      "Two deeded parking spaces",
      "Storage suite included",
    ],
    amenities: [
      "Private Elevator",
      "Terrace Kitchen",
      "Concierge",
      "Residents' Lap Pool",
      "Gym & Wellness Suite",
      "Smart Home System",
      "Secure Parking",
      "Storage Suite",
    ],
    agentId: "sophia-bennett",
  },
];

export const getProperty = (slug: string) =>
  properties.find((property) => property.slug === slug);

export const featuredProperties = properties.filter(
  (property) => property.featured,
);

export const locations = Array.from(
  new Set(properties.map((property) => property.city)),
).sort();

export const propertyTypes: PropertyType[] = [
  "Villa",
  "House",
  "Estate",
  "Penthouse",
  "Residence",
];

export const priceRanges = [
  { label: "Any price", value: "any" },
  { label: "Under $2M", value: "0-2000000" },
  { label: "$2M – $4M", value: "2000000-4000000" },
  { label: "$4M – $6M", value: "4000000-6000000" },
  { label: "$6M+", value: "6000000-99999999" },
];

export const bedOptions = [
  { label: "Any", value: "0" },
  { label: "3+", value: "3" },
  { label: "4+", value: "4" },
  { label: "5+", value: "5" },
  { label: "6+", value: "6" },
];

export const bathOptions = [
  { label: "Any", value: "0" },
  { label: "3+", value: "3" },
  { label: "4+", value: "4" },
  { label: "5+", value: "5" },
];

export const sortOptions = [
  { label: "Featured first", value: "featured" },
  { label: "Price: high to low", value: "price-desc" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Largest first", value: "area-desc" },
  { label: "Newest listings", value: "newest" },
];

export interface PropertyFilters {
  query?: string;
  location?: string;
  type?: string;
  price?: string;
  beds?: string;
  baths?: string;
  sort?: string;
  saved?: string;
}

export function filterProperties(
  filters: PropertyFilters,
  savedSlugs: string[] = [],
) {
  const query = filters.query?.trim().toLowerCase();

  let result = properties.filter((property) => {
    if (
      query &&
      !`${property.name} ${property.location} ${property.type}`
        .toLowerCase()
        .includes(query)
    ) {
      return false;
    }
    if (
      filters.location &&
      filters.location !== "any" &&
      property.city !== filters.location
    ) {
      return false;
    }
    if (
      filters.type &&
      filters.type !== "any" &&
      property.type !== filters.type
    ) {
      return false;
    }
    if (filters.price && filters.price !== "any") {
      const [min, max] = filters.price.split("-").map(Number);
      if (property.price < min || property.price > max) return false;
    }
    if (filters.beds && Number(filters.beds) > 0 && property.beds < Number(filters.beds)) {
      return false;
    }
    if (
      filters.baths &&
      Number(filters.baths) > 0 &&
      property.baths < Number(filters.baths)
    ) {
      return false;
    }
    if (filters.saved === "true" && !savedSlugs.includes(property.slug)) {
      return false;
    }
    return true;
  });

  switch (filters.sort) {
    case "price-desc":
      result = result.sort((a, b) => b.price - a.price);
      break;
    case "price-asc":
      result = result.sort((a, b) => a.price - b.price);
      break;
    case "area-desc":
      result = result.sort((a, b) => b.area - a.area);
      break;
    case "newest":
      result = result.sort((a, b) => a.listedDaysAgo - b.listedDaysAgo);
      break;
    default:
      result = result.sort(
        (a, b) => Number(b.featured) - Number(a.featured),
      );
  }

  return result;
}
