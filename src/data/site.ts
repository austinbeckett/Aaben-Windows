// Business facts for Aaben Windows & Doors. Source: aaben.com (crawled 2026-11-28).
// Change a fact here and it updates everywhere it appears.

export const site = {
  name: "Aaben Windows & Doors",
  legalName: "Aaben Windows and Doors Ltd.",
  url: "https://aaben.com",
  tagline: "Because You Deserve It.",
  founded: 1980,
  phone: "(613) 384-3163",
  phoneHref: "tel:+16133843163",
  emails: {
    quotes: "quotes@aaben.com",
    service: "service@aaben.com",
    info: "info@aaben.com",
  },
  address: {
    street: "700 Progress Ave.",
    city: "Kingston",
    region: "ON",
    postal: "K7M 4W9",
    mapUrl: "https://goo.gl/maps/ctDA5nEENzvag3XL6",
  },
  // Most pages list 5:00 pm; the old contact page said 5:30 pm. Confirm with client.
  hours: [
    { days: "Monday to Friday", short: "Mon to Fri", open: "7:30 am", close: "5:00 pm", note: "" },
    { days: "Saturday", short: "Sat", open: "10:00 am", close: "2:00 pm", note: "Closed Saturdays of holiday weekends" },
  ],
  serviceArea: {
    summary: "From Belleville to Brockville and north to Perth",
    towns: [
      "Kingston", "Belleville", "Napanee", "Gananoque", "Brockville", "Perth",
      "Sydenham", "Westport", "Harrowsmith", "Inverary", "Lansdowne", "Seeleys Bay",
    ],
  },
  social: {
    facebook: "https://www.facebook.com/aabenwindows/",
    instagram: "https://www.instagram.com/aabenwindows/",
  },
  reviewLinks: {
    google: "https://search.google.com/local/reviews?placeid=ChIJp4ssoFas0kwRPJywSdlLffM",
    houzz: "https://www.houzz.com/professionals/window-sales-and-installation/aaben-windows-and-doors-ltd-pfvwus-pf~26764671",
    bbb: "https://www.bbb.org/ca/on/kingston/profile/window-installation/aaben-windows-and-doors-ltd-0117-3214/customer-reviews",
  },
  financeitUrl: "https://www.financeit.ca/s/u4S1Kw",
  doorDesignerUrl: "https://design.novatechgroup.com/index.aspx?langue=en",
  brochureUrl: "https://aaben.com/wp-content/uploads/2019/03/Aaben-2018-brochure.pdf",
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "Windows", href: "/windows/" },
  { label: "Doors", href: "/doors/" },
  {
    label: "Services",
    href: "/installation/",
    children: [
      { label: "Installation", href: "/installation/" },
      { label: "Skylights and sun tunnels", href: "/skylightssun-tunnels/" },
      { label: "Design your door online", href: "/create-your-doors-online/" },
      { label: "Financing", href: "/financing/" },
    ],
  },
  { label: "Service areas", href: "/service-areas/" },
  {
    label: "Why Aaben",
    href: "/about-aaben/",
    children: [
      { label: "About Aaben", href: "/about-aaben/" },
      { label: "Why we never subcontract", href: "/why-we-never-subcontract/" },
      { label: "The order experience", href: "/the-aaben-order-experience/" },
      { label: "Warranty", href: "/warranty/" },
      { label: "Reviews", href: "/testimonials/" },
      { label: "Awards and memberships", href: "/awards-and-memberships/" },
    ],
  },
  { label: "Gallery", href: "/all-products/" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Products",
    links: [
      { label: "Windows", href: "/windows/" },
      { label: "Doors", href: "/doors/" },
      { label: "Design your door online", href: "/create-your-doors-online/" },
      { label: "Skylights and sun tunnels", href: "/skylightssun-tunnels/" },
      { label: "Installation", href: "/installation/" },
      { label: "Financing", href: "/financing/" },
      { label: "Service areas", href: "/service-areas/" },
    ],
  },
  {
    title: "Why Aaben",
    links: [
      { label: "About Aaben", href: "/about-aaben/" },
      { label: "Why we never subcontract", href: "/why-we-never-subcontract/" },
      { label: "The order experience", href: "/the-aaben-order-experience/" },
      { label: "Warranty", href: "/warranty/" },
      { label: "Reviews", href: "/testimonials/" },
      { label: "Awards and memberships", href: "/awards-and-memberships/" },
      { label: "Sales and promotions", href: "/current-sales-and-promotions/" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Free estimate", href: "/free-in-home-estimate/" },
      { label: "Contact us", href: "/contact-us/" },
      { label: "Before you buy", href: "/before-you-buy/" },
      { label: "FAQ", href: "/faq/" },
      { label: "The Blog Window", href: "/the-blog-window/" },
      { label: "Photo gallery", href: "/all-products/" },
      { label: "Privacy policy", href: "/privacy-policy-2/" },
    ],
  },
];

export const memberships = [
  "Canadian Home Builders Association",
  "Ontario Home Builders Association",
  "Kingston Home Builders Association",
  "Canadian Construction Association",
  "Kingston Construction Association",
  "Kingston Chamber of Commerce",
  "Better Business Bureau (A+ rating)",
  "Energy Star",
  "WSIB Ontario Health and Safety Excellence member",
  "Fenestration Canada",
];

export const partners = {
  lepage: { name: "Lepage Millwork", url: "https://www.lepagemillwork.com/en-ca/" },
  eurovinyl: { name: "Rehau by Euro Vinyl", url: "https://evw.ca/" },
  vinylbilt: { name: "Vinylbilt", url: "https://www.vinylbilt.com/" },
  standard: { name: "Standard Doors", url: "https://www.standarddoors.com/" },
  entryguard: { name: "Entryguard Doors", url: "https://entryguarddoors.com/" },
  novatech: { name: "Novatech", url: "https://www.groupenovatech.com/en_canada_west/high-performance-system" },
  velux: { name: "Velux", url: "https://www.velux.ca/" },
} as const;

export type PartnerKey = keyof typeof partners;

// Concern options for the lead form. A ?concern=… link pre-selects one.
export const concerns = ["Windows", "Doors", "Skylights or sun tunnels", "Installation question", "After-sales service", "Something else"];

// Map coordinates (OpenStreetMap / Nominatim, checked 2026-11-28).
export const showroomLocation = { lat: 44.2467, lng: -76.5711 };
export type MapTown = { name: string; lat: number; lng: number; key?: boolean; href?: string; label?: "top" | "right" | "left" | "bottom" };
export const mapTowns: MapTown[] = [
  { label: "bottom", name: "Kingston", lat: 44.2299, lng: -76.4804, key: true, href: "/service-areas/kingston/" },
  { label: "top", name: "Belleville", lat: 44.2436, lng: -77.3608, key: true, href: "/service-areas/belleville/" },
  { label: "top", name: "Napanee", lat: 44.2474, lng: -76.9506, key: true, href: "/service-areas/napanee/" },
  { label: "bottom", name: "Gananoque", lat: 44.3296, lng: -76.1627, key: true, href: "/service-areas/gananoque/" },
  { name: "Brockville", lat: 44.6039, lng: -75.7017, key: true, href: "/service-areas/brockville/" },
  { name: "Perth", lat: 44.8992, lng: -76.2487, key: true, href: "/service-areas/perth/" },
  { label: "top", name: "Sydenham", lat: 44.4108, lng: -76.5967 },
  { label: "top", name: "Westport", lat: 44.6785, lng: -76.3975, href: "/service-areas/westport/" },
  { label: "left", name: "Harrowsmith", lat: 44.4041, lng: -76.6655 },
  { label: "right", name: "Inverary", lat: 44.3885, lng: -76.473 },
  { label: "right", name: "Lansdowne", lat: 44.4058, lng: -76.0183 },
  { label: "right", name: "Seeleys Bay", lat: 44.4812, lng: -76.2398 },
];
