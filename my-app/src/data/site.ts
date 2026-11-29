const photo = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const site = {
  name: "Horizon Properties",
  phone: "(555) 246-7890",
  phoneHref: "tel:+15552467890",
  email: "hello@horizonproperties.com",
  address: "18 Harbour Row, Suite 900, Austin, TX 78701",
  hours: "Mon – Fri, 9:00 – 18:00",
  description:
    "A private real estate practice representing exceptional homes, estates and investment properties across the United States.",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export const services = [
  {
    id: "luxury-home-sales",
    number: "01",
    title: "Luxury Home Sales",
    description:
      "Discreet representation for buyers and sellers of architecturally significant homes, from first viewing to closing.",
    image: photo("1600585152220-90363fe7e115"),
  },
  {
    id: "property-investment",
    number: "02",
    title: "Property Investment",
    description:
      "Yield analysis, portfolio structuring and off-market access for private clients and family offices.",
    image: photo("1560518883-ce09059eeffa"),
  },
  {
    id: "property-marketing",
    number: "03",
    title: "Property Marketing",
    description:
      "Architectural photography, film and editorial campaigns that position a property in front of the right audience.",
    image: photo("1600607687939-ce8a6c25118c"),
  },
  {
    id: "real-estate-advisory",
    number: "04",
    title: "Real Estate Advisory",
    description:
      "Independent counsel on acquisitions, planning constraints, structuring and long-term hold strategy.",
    image: photo("1497366754035-f200968a6e72"),
  },
  {
    id: "property-valuation",
    number: "05",
    title: "Property Valuation",
    description:
      "Evidence-led valuations built on comparable sales, replacement cost and current market depth.",
    image: photo("1600566753376-12c8ab7fb75b"),
  },
  {
    id: "relocation-services",
    number: "06",
    title: "Relocation Services",
    description:
      "A single point of contact for schools, interiors, staffing and the practicalities of a new city.",
    image: photo("1600210491892-03d54c0aaf87"),
  },
];

export const whyHorizon = {
  image: photo("1600585153490-76fb20a32601"),
  pillars: [
    {
      title: "Trusted Expertise",
      description:
        "Two decades advising on the upper end of the residential market, with an average of 14 years' experience per advisor.",
    },
    {
      title: "Off-Market Access",
      description:
        "A private register of homes that are never publicly listed, shared only with qualified buyers.",
    },
    {
      title: "End-to-End Advisory",
      description:
        "Valuation, negotiation, legal coordination and handover handled by one team, start to finish.",
    },
    {
      title: "Global Network",
      description:
        "Partner offices across Europe, the Gulf and the Americas for cross-border purchases.",
    },
  ],
  stats: [
    { value: "20", suffix: "yrs", label: "Advising private clients" },
    { value: "1,240", suffix: "+", label: "Homes placed" },
    { value: "$2.4", suffix: "B", label: "Transacted value" },
    { value: "98", suffix: "%", label: "Client referral rate" },
  ],
};

export const aboutImages = {
  main: photo("1600607687939-ce8a6c25118c"),
  secondary: photo("1600566753086-00f18fb6b3ea"),
};

export const ctaImage = photo("1600585154340-be6161a56a0c", 1200);
