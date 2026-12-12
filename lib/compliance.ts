// Licences, registrations and the regulatory requirements that may apply to
// Denula's services. Used by /legal/licences and /legal/regulatory-information.
//
// RULES
// - LICENCES lists only documents management has checked against the
//   original certificate. It starts empty on purpose: nothing is shown as
//   held until it is verified.
// - REQUIREMENTS is a checklist for management and the company's lawyer. It
//   says which laws MAY apply; it is not legal advice and does not say the
//   company holds, or needs, any of them until a lawyer confirms.
// - No government logos or accreditation badges are used anywhere.

export type Licence = {
  name: string; // e.g. "Certificate of Incorporation"
  authority: string; // e.g. "Registrar of Companies, Sri Lanka"
  number: string;
  country: string;
  issued: string | null; // YYYY-MM-DD
  expires: string | null; // YYYY-MM-DD, null = does not expire
  verifiedOn: string; // date management checked the original
};

// Add an entry only after checking the original certificate.
export const LICENCES: Licence[] = [];

export type Requirement = {
  area: string;
  appliesTo: string; // which Denula service
  requirement: string;
  authority: string;
  law: string;
  status: "To verify";
};

export const REQUIREMENTS: Requirement[] = [
  {
    area: "Company registration",
    appliesTo: "Whole company",
    requirement: "Certificate of incorporation, annual returns and registered office details kept up to date",
    authority: "Department of the Registrar of Companies",
    law: "Companies Act No. 7 of 2007",
    status: "To verify",
  },
  {
    area: "Tax registration",
    appliesTo: "Whole company",
    requirement: "Taxpayer Identification Number (TIN); VAT registration if the turnover threshold is met",
    authority: "Inland Revenue Department",
    law: "Inland Revenue Act No. 24 of 2017; Value Added Tax Act No. 14 of 2002",
    status: "To verify",
  },
  {
    area: "Local business licence",
    appliesTo: "Office premises",
    requirement: "Trade licence or business registration with the local authority for the Kaduwela office",
    authority: "Kaduwela Municipal Council (or the relevant local authority)",
    law: "Local authority by-laws",
    status: "To verify",
  },
  {
    area: "Travel and tours",
    appliesTo: "Inbound / Outbound Tours",
    requirement: "Registration as a travel agent and/or tour operator before selling tours",
    authority: "Sri Lanka Tourism Development Authority (SLTDA)",
    law: "Tourism Act No. 38 of 2005",
    status: "To verify",
  },
  {
    area: "Air ticketing",
    appliesTo: "Inbound / Outbound Tours (if air tickets are sold)",
    requirement: "Airline appointment or IATA accreditation, or buying through an accredited consolidator",
    authority: "Airlines / IATA",
    law: "Industry rules",
    status: "To verify",
  },
  {
    area: "Visa services",
    appliesTo: "Tours (visa document help)",
    requirement: "Confirm that visa help is document guidance only and not legal immigration advice; follow each embassy's rules for agents",
    authority: "Relevant embassies and immigration authorities",
    law: "Laws of each destination country",
    status: "To verify",
  },
  {
    area: "Foreign employment",
    appliesTo: "Only if Denula recruits for jobs or work visas abroad",
    requirement: "Licence as a foreign employment agency. Recruiting for overseas jobs without this licence is an offence",
    authority: "Sri Lanka Bureau of Foreign Employment (SLBFE)",
    law: "Sri Lanka Bureau of Foreign Employment Act No. 21 of 1985",
    status: "To verify",
  },
  {
    area: "Gems",
    appliesTo: "Import (gems), Export (gems)",
    requirement: "Gem dealer and gem export licences; export documentation for each consignment",
    authority: "National Gem and Jewellery Authority (NGJA)",
    law: "National Gem and Jewellery Authority Act No. 50 of 1993",
    status: "To verify",
  },
  {
    area: "Imports and exports",
    appliesTo: "Import (vehicles, spare parts), Export",
    requirement: "Importer/exporter registration, import licences where needed, customs clearance",
    authority: "Department of Imports and Exports Control; Sri Lanka Customs",
    law: "Imports and Exports (Control) Act No. 1 of 1969; Customs Ordinance",
    status: "To verify",
  },
  {
    area: "Vehicle imports",
    appliesTo: "Import (vehicles)",
    requirement: "Current vehicle import rules and approvals, registration of imported vehicles",
    authority: "Ministry of Finance; Department of Motor Traffic",
    law: "Gazette notifications on vehicle imports; Motor Traffic Act",
    status: "To verify",
  },
  {
    area: "Construction",
    appliesTo: "Construction",
    requirement: "Contractor registration and grading before taking construction contracts",
    authority: "Construction Industry Development Authority (CIDA)",
    law: "Construction Industry Development Act No. 33 of 2014",
    status: "To verify",
  },
  {
    area: "Real estate and apartments",
    appliesTo: "Real Estate",
    requirement: "Approvals for building and selling apartments (condominium plans) and property transfers",
    authority: "Condominium Management Authority; Urban Development Authority; local authority",
    law: "Apartment Ownership Law No. 11 of 1973 and related laws",
    status: "To verify",
  },
  {
    area: "Vehicle and machinery hire",
    appliesTo: "Transport Service",
    requirement: "Registration, revenue licences, insurance and permits for hired heavy vehicles and machinery",
    authority: "Department of Motor Traffic; insurers",
    law: "Motor Traffic Act and related regulations",
    status: "To verify",
  },
  {
    area: "Personal data",
    appliesTo: "Website, enquiries, customer records",
    requirement: "Lawful processing, a privacy notice, data-subject rights, security, a named data protection officer where required, rules for sending data abroad",
    authority: "Data Protection Authority of Sri Lanka",
    law: "Personal Data Protection Act No. 9 of 2022",
    status: "To verify",
  },
  {
    area: "Consumer protection",
    appliesTo: "All sales to consumers",
    requirement: "Fair trading, honest prices and descriptions, handling of consumer complaints",
    authority: "Consumer Affairs Authority",
    law: "Consumer Affairs Authority Act No. 9 of 2003",
    status: "To verify",
  },
  {
    area: "Electronic commerce",
    appliesTo: "Website, online accounts and electronic records",
    requirement: "Validity of electronic contracts, records and communications",
    authority: "Information and Communication Technology Agency (ICTA)",
    law: "Electronic Transactions Act No. 19 of 2006",
    status: "To verify",
  },
  {
    area: "International payments",
    appliesTo: "Foreign-currency payments from or to customers abroad",
    requirement: "Receiving and sending foreign currency through authorised dealers (banks)",
    authority: "Central Bank of Sri Lanka",
    law: "Foreign Exchange Act No. 12 of 2017",
    status: "To verify",
  },
  {
    area: "Online payments",
    appliesTo: "Only if card payments are switched on",
    requirement: "Payment gateway agreement; card data handled only by the gateway (PCI DSS)",
    authority: "Payment gateway / acquiring bank",
    law: "Gateway terms; PCI DSS",
    status: "To verify",
  },
  {
    area: "Advertising",
    appliesTo: "Website adverts, offers and social media",
    requirement: "Truthful advertising; no misleading prices or claims",
    authority: "Consumer Affairs Authority",
    law: "Consumer Affairs Authority Act No. 9 of 2003",
    status: "To verify",
  },
  {
    area: "Customers abroad",
    appliesTo: "Customers living in the EU, UK and other countries",
    requirement: "Their own privacy and consumer laws may also apply (for example the EU GDPR) when services are offered to them",
    authority: "Authorities of the customer's country",
    law: "e.g. EU General Data Protection Regulation",
    status: "To verify",
  },
];
