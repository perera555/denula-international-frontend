// Shapes returned by the Denula backend (public views). Decimals arrive as strings.
type Money = string | number | null;

export type Tour = {
  id: string;
  slug: string;
  title: string;
  tourType: "OUTBOUND" | "INBOUND";
  destination: string;
  country: string | null;
  summary: string;
  durationDays: number;
  inclusions: string[];
  pricingMode: "FIXED" | "ON_REQUEST";
  price: Money;
  currency: string | null;
  images: string[];
};

export type Hotel = {
  id: string;
  name: string;
  city: string;
  country: string;
  starRating: number | null;
  summary: string;
  facilities: string[];
  pricingMode: "FIXED" | "ON_REQUEST";
  price: Money;
  currency: string | null;
  images: string[];
};

export type Gem = {
  id: string;
  sku: string;
  name: string;
  itemType: "GEMSTONE" | "JEWELLERY";
  category: string;
  description: string;
  weight: Money;
  weightUnit: string;
  colour: string | null;
  origin: string | null;
  treatment: string | null;
  pricingMode: "FIXED" | "ON_REQUEST";
  price: Money;
  currency: string | null;
  availability: "AVAILABLE" | "RESERVED" | "SOLD";
  images: string[];
};

export type Vehicle = {
  id: string;
  sku: string;
  listingType: "NEW_VEHICLE" | "USED_VEHICLE" | "SPARE_PART" | "HEAVY_MACHINERY";
  title: string;
  description: string;
  make: string | null;
  model: string | null;
  year: number | null;
  mileageKm: number | null;
  fuelType: string | null;
  transmission: string | null;
  pricingMode: "FIXED" | "ON_REQUEST";
  price: Money;
  currency: string | null;
  availability: string;
  images: string[];
};

export type Vacancy = {
  id: string;
  reference: string;
  title: string;
  category: string;
  country: string;
  region: string;
  city: string | null;
  employer: string | null;
  positions: number;
  salaryMin: Money;
  salaryMax: Money;
  salaryCurrency: string;
  salaryPeriod: string;
  description: string;
  benefits: string[];
  deadline: string | null;
  featured: boolean;
  images: string[];
};

export type EventItem = {
  id: string;
  name: string;
  eventType: string;
  description: string;
  venue: string;
  city: string | null;
  country: string | null;
  startDate: string;
  endDate: string;
  fee: Money;
  currency: string | null;
  seatsLeft: number | null;
  registrationOpen: boolean;
  images: string[];
};

export type ShopItem = {
  itemType: string;
  itemId: string;
  kind: string;
  sku: string;
  name: string;
  category: string;
  brand: string | null;
  summary: string | null;
  image: string | null;
  price: number;
  compareAtPrice: number | null;
  discountPercent: number;
  currency: string;
};

export type TeamMember = {
  id: string;
  name: string;
  position: string;
  department: string | null;
  bio: string | null;
  photo: string | null;
  email: string | null;
};

export type Story = {
  id: string;
  name: string;
  country: string;
  jobTitle: string | null;
  visaYear: number | null;
  visaType: string | null;
  story: string;
  photos: string[];
  knownAs: string | null;
  quote: string | null;
  featured: boolean;
};

export type Division = "TRAVEL" | "EVENTS" | "GEMS" | "VEHICLES" | "IMPORT" | "EXPORT";
