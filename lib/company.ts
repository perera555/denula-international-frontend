// Denula International (Pvt) Ltd - company details and website structure,
// as supplied by the company. Used by the nav, footer, home, about, contact,
// service pages and the enquiry / appointment forms.

export const COMPANY = {
  name: "Denula International (Pvt) Ltd",
  address: "No. 147/B, Welivita, Kaduwela, Sri Lanka",
  website: "www.denulainternational.com",
  emails: ["info@denulainternational.com", "lasantha@denulainternational.com"],
  phones: ["+94 117 798 949", "+94 117 446 577", "+94 112 078 767", "+94 117 662 507"],
  directors: [
    { name: "Lasantha Mahadurage", title: "Director", photo: "/directors/lasantha-mahadurage.jpg", email: "lasantha@denulainternational.com" },
    { name: "Anjali Perera", title: "Directress", photo: "/directors/anjalee-hemalini-perera.jpg", email: null },
  ],
  about:
    "Denula International (Pvt) Ltd is the mother company which has given birth to many subsidiaries who are specialised in different areas.",
  // what the company is mainly involved in
  activities: [
    "Import, distribute and sale of all kinds of vehicles and vehicle spare parts",
    "Import, export and sale of all kinds of gems",
    "Construction of buildings and roads, and engineering services",
    "Buying and selling properties",
    "Hiring heavy vehicles, machinery and equipment, transport services and supply of all building materials",
    "Organising inbound and outbound tours",
  ],
  subsidiaries: ["Vethuli Traders", "LG Construction", "Denula International Trading Company", "Dian Enterprises"],
};

export const telLink = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

// Legal and registration details, used by the legal pages, the footer and the
// search-engine data. null = not supplied yet: the site shows
// "To be provided by management" instead. Never fill a field with a value
// that has not been checked against the official document.
export const COMPANY_LEGAL = {
  registeredName: "Denula International (Pvt) Ltd",
  registrationNumber: null as string | null, // Registrar of Companies, e.g. "PV 000000"
  incorporationCountry: "Sri Lanka",
  registeredAddress: null as string | null, // address on the certificate of incorporation
  operatingAddress: COMPANY.address,
  telephone: COMPANY.phones[0],
  officialEmail: COMPANY.emails[0],
  supportEmail: null as string | null, // a customer-support mailbox, if different
  privacyContact: null as string | null, // person or mailbox for data-protection requests
  websiteDomain: COMPANY.website,
  taxIdentificationNumber: null as string | null, // Inland Revenue TIN
  vatRegistrationNumber: null as string | null, // only if VAT-registered
  directors: COMPANY.directors.map((d) => `${d.name} (${d.title})`),
  // social media pages (none confirmed yet): { label: "Facebook", url: "https://..." }
  social: [] as { label: string; url: string }[],
};

export const PENDING = "To be provided by management";
export const orPending = (value: string | null | undefined) => (value && value.trim() ? value : PENDING);

// Public address of the website, for links in search-engine data and the sitemap
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://denula-international-web.vercel.app").replace(/\/$/, "");

// The service pages. `division` is the backend Division used for enquiries
// and appointments.
export const DIVISIONS = [
  {
    slug: "import",
    href: "/import",
    division: "IMPORT",
    icon: "🚗",
    title: "Import",
    short: "Import",
    text: "A leading importer of all kinds of automobiles, automobile spare parts and gems for many countries.",
    services: ["All kinds of automobiles", "Automobile spare parts", "Varieties of gems"],
    tint: "from-amber-100 to-white",
    grad: "from-amber-400 via-orange-500 to-rose-600",
  },
  {
    slug: "export",
    href: "/export",
    division: "EXPORT",
    icon: "💎",
    title: "Export",
    short: "Export",
    text: "Exporters of every variety of gems, through a network that reaches around the world.",
    services: ["All kinds of gems", "Worldwide network", "Certified & insured shipping"],
    tint: "from-blue-100 to-white",
    grad: "from-sky-400 via-blue-600 to-violet-700",
  },
  {
    slug: "construction",
    href: "/construction",
    division: "CONSTRUCTION",
    icon: "🏗️",
    title: "Construction",
    short: "Construction",
    text: "Planning and construction of commercial and non-commercial buildings, roads, building materials and engineering services.",
    services: ["Building construction", "Road construction & maintenance", "Building materials", "Engineering services"],
    tint: "from-orange-100 to-white",
    grad: "from-yellow-400 via-amber-500 to-orange-700",
  },
  {
    slug: "tours",
    href: "/tours",
    division: "TRAVEL",
    icon: "✈️",
    title: "Inbound / Outbound Tours",
    short: "Tours",
    text: "Organisers of all kinds of inbound and outbound holiday packages, ready-made or tailor-made.",
    services: ["Outbound tours", "Inbound tours", "Tailor-made packages"],
    tint: "from-sky-100 to-white",
    grad: "from-cyan-400 via-sky-500 to-blue-700",
  },
  {
    slug: "real-estate",
    href: "/real-estate",
    division: "REAL_ESTATE",
    icon: "🏢",
    title: "Real Estate",
    short: "Real Estate",
    text: "Buying properties, and building and selling comfortable apartments and commercial properties.",
    services: ["Buying properties", "Apartments", "Commercial properties"],
    tint: "from-emerald-100 to-white",
    grad: "from-emerald-400 via-teal-500 to-cyan-700",
  },
  {
    slug: "transport",
    href: "/transport",
    division: "VEHICLES",
    icon: "🚛",
    title: "Transport Service",
    short: "Transport",
    text: "Hire and leasing of heavy vehicles and machinery, heavy transport, and 24×7 roadside recovery.",
    services: ["Heavy vehicle & machinery hire", "Heavy transport", "24×7 roadside recovery"],
    tint: "from-indigo-100 to-white",
    grad: "from-fuchsia-500 via-purple-600 to-indigo-700",
  },
] as const;

export type DivisionInfo = (typeof DIVISIONS)[number];

export function divisionBySlug(slug: string): DivisionInfo {
  return DIVISIONS.find((d) => d.slug == slug)!;
}
