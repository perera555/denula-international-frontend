// Denula International - legal and customer policy documents.
//
// STATUS: every document is a DRAFT (version 0.1). It must be reviewed by the
// company's lawyer and approved by management before it is treated as
// binding. Until then each page shows a "Draft" notice.
//
// HOW TO READ THIS FILE
// - A section without `approval` describes what the website and the company
//   actually do today (checked against the website and backend code).
// - A section with `approval` is a proposed policy: management must decide
//   it. The page labels it "Requires management approval".
// - "[To be confirmed: ...]" marks a fact management must supply. Pages
//   highlight it in yellow. Never replace it with a guess.
//
// To publish an approved version: update `version`, `lastUpdated` and
// `effective` in LEGAL_META (or per document), remove the `approval` notes
// that were approved, and remove the draft notice by setting status to
// "Approved".
import { COMPANY, COMPANY_LEGAL, orPending } from "./company";

export type Block = string | { list: string[] };
export type LegalSection = { heading: string; blocks: Block[]; approval?: string };
export type LegalGroup = "Legal" | "Customer policies" | "Website" | "Compliance";
export type LegalDoc = {
  slug: string;
  title: string;
  group: LegalGroup;
  summary: string;
  sections: LegalSection[];
  version?: string;
  lastUpdated?: string;
  effective?: string | null;
};

import { LEGAL_META } from "./legal-meta";
export { LEGAL_META };

const NAME = COMPANY_LEGAL.registeredName;
const EMAIL = COMPANY_LEGAL.officialEmail;
const PHONE = COMPANY_LEGAL.telephone;
const ADDRESS = COMPANY_LEGAL.operatingAddress;
const REG_NO = orPending(COMPANY_LEGAL.registrationNumber);

// Shared sections
const contactSection = (extra?: string): LegalSection => ({
  heading: "Contact us",
  blocks: [
    `${NAME}${extra ? ` - ${extra}` : ""}`,
    {
      list: [
        `Address: ${ADDRESS}`,
        `Telephone: ${PHONE}`,
        `Email: ${EMAIL}`,
        `Company registration number: ${REG_NO}`,
      ],
    },
  ],
});

const SERVICES =
  "import of vehicles, vehicle spare parts and gems; export of gems; construction of buildings and roads, building materials and engineering services; real estate; inbound and outbound tours; and hire of heavy vehicles, machinery and transport services";

export const LEGAL_DOCS: LegalDoc[] = [
  // ───────────────────────────── LEGAL ─────────────────────────────
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    group: "Legal",
    summary: "The rules for using this website and for dealing with Denula International.",
    sections: [
      {
        heading: "About these terms",
        blocks: [
          `These terms apply when you use this website or ask ${NAME} ("Denula", "we", "us") for a service. ${NAME} is a private limited company incorporated in ${COMPANY_LEGAL.incorporationCountry} (company registration number: ${REG_NO}), with its office at ${ADDRESS}.`,
          "By using the website you accept these terms. If you do not agree, please do not use the website.",
        ],
      },
      {
        heading: "Our services",
        blocks: [
          `Denula and its group companies offer ${SERVICES}.`,
          "The website gives general information about these services and lets you send an enquiry, book an appointment, create an account, ask for a quotation and write a review. Information on the website is not an offer that you can accept: a service is agreed only when we confirm it to you in writing (for example a written quotation, invoice or contract).",
        ],
      },
      {
        heading: "Prices and quotations",
        blocks: [
          "Prices shown on the website are a guide. Most of our services are priced by written quotation because the final price depends on the details, quantities, supplier prices, exchange rates, taxes and duties.",
          "A quotation is valid only for the period written on it.",
        ],
      },
      {
        heading: "Payments, cancellations and refunds",
        blocks: [
          "The website does not currently take payments online. How and when you pay is set out in your quotation, invoice or contract.",
          "Our Payment Policy, Booking Policy, Cancellation Policy and Refund Policy explain the general approach. Where your written quotation or contract says something different, the written quotation or contract applies.",
        ],
      },
      {
        heading: "Third-party suppliers",
        blocks: [
          "Many services involve other businesses, such as airlines, hotels, shipping lines, manufacturers, government offices and embassies. Their own terms also apply, and we are not responsible for decisions they make. See our Third-Party Services Disclaimer.",
        ],
      },
      {
        heading: "Your responsibilities",
        blocks: [
          {
            list: [
              "Give us accurate and complete information, and tell us when it changes.",
              "Check your quotation, booking and travel documents, and tell us about any mistake straight away.",
              "Follow the laws of Sri Lanka and of any country you travel to or send goods to.",
              "Use the website lawfully, as set out in our Website Acceptable Use Policy.",
            ],
          },
        ],
      },
      {
        heading: "Limitation of liability",
        approval: "The limit of Denula's liability must be decided by management with legal advice.",
        blocks: [
          "Nothing in these terms limits any right you have under the Consumer Affairs Authority Act No. 9 of 2003 or any other law that cannot be excluded.",
          "[To be confirmed: the extent to which Denula limits its liability for indirect loss, loss caused by third-party suppliers, and events outside its control.]",
        ],
      },
      {
        heading: "Changes to these terms",
        blocks: [
          "We may update these terms. The version number and dates at the top of this page show which version applies. Changes do not affect a service already confirmed in writing, unless the law requires it.",
        ],
      },
      {
        heading: "Governing law",
        approval: "Governing law and the courts for disputes must be confirmed by the company's lawyer.",
        blocks: ["[To be confirmed: these terms are governed by the laws of Sri Lanka and disputes are heard by the courts of Sri Lanka.]"],
      },
      contactSection(),
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    group: "Legal",
    summary: "The limits of the information shown on this website.",
    sections: [
      {
        heading: "General information only",
        blocks: [
          "The information on this website is for general guidance. We try to keep it accurate and up to date, but details such as prices, availability, specifications, travel requirements and government rules can change without notice.",
          "Please confirm anything important with us in writing before you rely on it.",
        ],
      },
      {
        heading: "Photos and descriptions",
        blocks: [
          "Photos are for illustration. Gems, vehicles, properties and tour hotels can differ from the photos. The written description in your quotation or contract is what counts.",
        ],
      },
      {
        heading: "No professional advice",
        blocks: [
          "Nothing on the website is legal, immigration, tax, financial or engineering advice. Please get advice from a qualified professional for your situation.",
        ],
      },
      {
        heading: "Sample content",
        blocks: [
          "Where the website shows sample reviews or sample content (for example before real reviews have been received), it is clearly labelled as a sample and is not a real customer's opinion.",
        ],
      },
      {
        heading: "Website assistant",
        blocks: [
          "The chat assistant on the website is an automated computer program, not a person. Its answers can be wrong or incomplete. It cannot confirm bookings, prices or decisions; only a written confirmation from our staff does that.",
        ],
      },
      {
        heading: "Links to other websites",
        blocks: ["Links to other websites are for convenience. We do not control those websites and are not responsible for their content."],
      },
      contactSection(),
    ],
  },
  {
    slug: "intellectual-property",
    title: "Intellectual Property Policy",
    group: "Legal",
    summary: "Who owns the content on this website and how it may be used.",
    sections: [
      {
        heading: "Our content",
        blocks: [
          `The Denula name and logo, the design of this website and the text, photos and graphics we created belong to ${NAME} or are used with permission. They are protected by the Intellectual Property Act No. 36 of 2003 of Sri Lanka and by international law.`,
        ],
      },
      {
        heading: "What you may do",
        blocks: [
          {
            list: [
              "View the website and print or save pages for your own personal, non-commercial use.",
              "Share a link to a page of the website.",
            ],
          },
        ],
      },
      {
        heading: "What you may not do",
        blocks: [
          {
            list: [
              "Copy, sell or republish our content, logo or photos without our written permission.",
              "Use the Denula name or logo in a way that suggests we endorse you, or to pretend to be Denula.",
              "Copy the website's data automatically (scraping) except as allowed by the Website Acceptable Use Policy.",
            ],
          },
        ],
      },
      {
        heading: "Other people's material",
        blocks: [
          "Some photos and map data belong to other people and are used under their licences. Trade marks of other companies (for example vehicle brands) belong to their owners and are used only to describe products.",
          "[To be confirmed: the source and licence of every stock photo and third-party image used on the website.]",
        ],
      },
      {
        heading: "Content you send us",
        blocks: [
          "When you send us a review or a photo, you confirm that you have the right to share it and you allow us to show it on the website and in our marketing. You can ask us to remove it at any time.",
        ],
      },
      {
        heading: "Reporting a problem",
        blocks: [`If you believe something on the website uses your work without permission, please email ${EMAIL} with the details and we will look into it.`],
      },
    ],
  },
  {
    slug: "copyright-notice",
    title: "Copyright Notice",
    group: "Legal",
    summary: "Copyright in this website.",
    sections: [
      {
        heading: "Copyright",
        blocks: [
          `© ${LEGAL_META.lastUpdated.slice(0, 4)} ${NAME}. All rights reserved.`,
          "Unless stated otherwise, copyright in the content of this website belongs to Denula International (Pvt) Ltd. No part may be copied, republished or distributed without written permission, except for personal, non-commercial use as described in our Intellectual Property Policy.",
        ],
      },
      { heading: "Permission requests", blocks: [`Please send requests to use our content to ${EMAIL}.`] },
    ],
  },
  {
    slug: "third-party-services",
    title: "Third-Party Services Disclaimer",
    group: "Legal",
    summary: "Services provided by other businesses that we arrange or use.",
    sections: [
      {
        heading: "Services we arrange",
        blocks: [
          "Many of our services depend on other businesses, for example airlines, hotels, tour operators, shipping and freight companies, vehicle and parts manufacturers, banks, insurers, embassies and government departments.",
          "Those businesses provide their part of the service under their own terms. Their decisions (such as schedule changes, cancellations, visa decisions, customs decisions or price changes) are outside our control. We will help you as far as we reasonably can, but we are not responsible for their acts or omissions.",
        ],
        approval: "How far Denula accepts responsibility for suppliers it chooses must be decided with legal advice.",
      },
      {
        heading: "Services this website uses",
        blocks: [
          "To run the website we use these service providers. They process data for us under their own terms and security measures:",
          {
            list: [
              "Vercel - website hosting and file storage.",
              "Neon - database hosting (servers in the Asia Pacific region).",
              "Anthropic - the AI service behind the website chat assistant, when it is switched on.",
              "Google - map tiles and, if used, Google sign-in and Google Calendar for appointments.",
              "Image hosting services for some photos on the website.",
            ],
          },
          "[To be confirmed: whether SMS (Notify.lk) or a payment gateway (PayHere or Stripe) is switched on. They are supported by the system but not currently used by the website.]",
        ],
      },
    ],
  },
  {
    slug: "visa-disclaimer",
    title: "Visa & Immigration Disclaimer",
    group: "Legal",
    summary: "What we can and cannot do when we help with visa documents.",
    sections: [
      {
        heading: "We are not a government authority",
        blocks: [
          "Denula International is not a government, embassy or immigration authority. Every visa is decided only by the government authority of the country concerned.",
        ],
      },
      {
        heading: "No guarantee of a visa",
        blocks: [
          "We cannot guarantee that a visa will be granted, or when. Any processing time we mention is an estimate based on the authority's published information or past experience, and the authority can take longer.",
        ],
      },
      {
        heading: "Requirements can change",
        blocks: ["Visa rules, fees and required documents can change at any time without notice. We will tell you about changes we learn of, but the authority's current rules always apply."],
      },
      {
        heading: "Your documents",
        blocks: [
          "You are responsible for giving complete, true and genuine documents and information. False or misleading information can lead to refusal, a ban on future applications or prosecution. We will not submit documents we believe are false.",
        ],
      },
      {
        heading: "Fees",
        blocks: [
          "Government and embassy fees, visa centre charges and fees of other third parties are separate from our service fee. Your quotation shows them separately. Government and third-party fees are usually not refundable if a visa is refused.",
        ],
      },
      {
        heading: "Not legal advice",
        blocks: [
          "Our help with visas is practical help with documents and bookings. It is not legal immigration advice. For legal advice, please consult a qualified lawyer or an authorised immigration adviser.",
        ],
      },
      {
        heading: "Work visas and jobs abroad",
        approval: "Management must confirm whether Denula offers any work-visa or overseas-job service. Recruiting for foreign employment from Sri Lanka requires a licence from the Sri Lanka Bureau of Foreign Employment.",
        blocks: ["[To be confirmed: Denula does not recruit workers for jobs abroad unless it holds the required licence, which would be shown on our Licences & Registrations page.]"],
      },
    ],
  },

  // ─────────────────────────── CUSTOMER ───────────────────────────
  {
    slug: "booking-policy",
    title: "Booking Policy",
    group: "Customer policies",
    summary: "How enquiries, appointments and bookings work.",
    sections: [
      {
        heading: "Enquiries",
        blocks: [
          "You can send an enquiry from any service page or the Contact page. You receive a reference number. An enquiry does not reserve anything or create an obligation for you or for us.",
        ],
      },
      {
        heading: "Appointments",
        blocks: [
          "You can request an office visit, phone call or video call on the Appointments page, Monday to Saturday between 09:00 and 17:00 Sri Lanka time. A request is confirmed only when our staff confirm it. Please tell us if you cannot attend.",
        ],
      },
      {
        heading: "When a booking is confirmed",
        blocks: [
          "A booking (for example a tour, vehicle hire, an order of goods or a construction job) is confirmed only when we send you a written confirmation, quotation acceptance, invoice or contract, and any required deposit has been received.",
        ],
        approval: "Deposit amounts and the exact point a booking becomes binding must be set by management for each division.",
      },
      {
        heading: "Your details",
        blocks: [
          "Names on tour and ticket bookings must match your passport. Please check every confirmation as soon as you receive it and tell us about any mistake straight away; some suppliers charge for corrections.",
        ],
      },
      {
        heading: "Changes by you",
        blocks: ["Ask us in writing. We will tell you whether the change is possible and any cost before we make it. See also our Cancellation Policy."],
      },
      {
        heading: "Changes by us or our suppliers",
        blocks: [
          "If a supplier changes or cancels part of your booking, we will tell you as soon as we know and explain your options.",
        ],
      },
      contactSection(),
    ],
  },
  {
    slug: "payment-policy",
    title: "Payment Policy",
    group: "Customer policies",
    summary: "How payments for our services work.",
    sections: [
      {
        heading: "No online payments at the moment",
        blocks: [
          "The website does not currently take card or online payments. Shop items and services are ordered by enquiry, and we send you a quotation or invoice. We will never ask for your card number, PIN or online banking password by email, phone or chat.",
        ],
      },
      {
        heading: "Accepted payment methods",
        approval: "Management must confirm the accepted payment methods, the bank account details, and whether card payments will be switched on.",
        blocks: [
          "[To be confirmed: payment methods (for example bank transfer, cash at the office, cheque), and the company bank account shown on invoices.]",
          "Always check that the bank account on an invoice belongs to Denula International (Pvt) Ltd. If you receive a message asking you to pay into a different account, call us on " + PHONE + " before paying.",
        ],
      },
      {
        heading: "Currency",
        blocks: [
          "Prices are in Sri Lankan rupees (LKR) unless the quotation says another currency. Payments from abroad are received through banks under the Foreign Exchange Act No. 12 of 2017. Bank charges and exchange-rate differences are [To be confirmed: paid by the customer / shared].",
        ],
      },
      {
        heading: "Payment confirmation",
        blocks: ["We confirm each payment we receive in writing. Please keep your bank slip or receipt until you receive our confirmation."],
      },
      {
        heading: "Failed or late payments",
        approval: "Consequences of late payment (holding periods, cancellation, interest) must be set by management.",
        blocks: ["[To be confirmed: how long items or bookings are held while a payment is pending, and what happens if payment is not received.]"],
      },
      {
        heading: "Additional charges",
        blocks: [
          "Taxes, customs duties, government fees, shipping, insurance and supplier surcharges may apply. Your quotation lists the charges we know about. If a government or supplier changes a charge before the service is delivered, we will tell you before passing it on, where the law allows.",
        ],
      },
      {
        heading: "Transaction security",
        blocks: ["If card payments are switched on in future, card details will be entered only on the payment provider's secure page. Denula will not see or store full card numbers."],
      },
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund Policy",
    group: "Customer policies",
    summary: "How refund requests are handled.",
    sections: [
      {
        heading: "Your legal rights",
        blocks: [
          "Nothing in this policy affects your rights under the Consumer Affairs Authority Act No. 9 of 2003, for example if goods are defective or not as described.",
        ],
      },
      {
        heading: "How to ask for a refund",
        blocks: [
          `Email ${EMAIL} or write to us at our office with your name, reference number, what you paid for and why you are asking for a refund. We will acknowledge your request.`,
        ],
      },
      {
        heading: "Refund eligibility and processing time",
        approval: "Refund eligibility, deductions and processing periods must be approved by management for each division. No refund period is promised until then.",
        blocks: [
          "[To be confirmed: which payments can be refunded, any deductions for work already done, and how long refunds take.]",
        ],
      },
      {
        heading: "Third-party charges",
        blocks: [
          "Amounts paid to third parties for you, such as airline tickets, hotel deposits, embassy and visa fees, customs duties, government fees and shipping costs, can be refunded only if and when the third party refunds them to us, and under their rules.",
        ],
      },
      {
        heading: "How refunds are paid",
        blocks: ["Refunds are paid to the person who paid, by the same method where possible, or by bank transfer to an account in their name."],
      },
    ],
  },
  {
    slug: "cancellation-policy",
    title: "Cancellation Policy",
    group: "Customer policies",
    summary: "Cancelling or changing a booking or order.",
    sections: [
      {
        heading: "Cancelling a booking or order",
        blocks: [
          "Please cancel in writing (email or letter) and quote your reference number. The cancellation takes effect on the day we receive it.",
        ],
      },
      {
        heading: "Cancellation deadlines and charges",
        approval: "Cancellation deadlines and charges must be set by management for each type of service.",
        blocks: [
          "[To be confirmed: the cancellation charges for tours, vehicle and machinery hire, orders of goods (including special orders and imports), construction contracts and property reservations.]",
          "Your quotation or contract shows the cancellation terms for your booking. Charges made by suppliers (for example airline and hotel cancellation fees) are passed on as charged.",
        ],
      },
      {
        heading: "Changes to a booking",
        blocks: ["Changes are treated as a request. We will tell you what is possible and any supplier fees before making the change."],
      },
      {
        heading: "If we must cancel",
        blocks: [
          "If we have to cancel a confirmed service for reasons within our control, we will offer you an alternative or [To be confirmed: a refund of the amounts paid to us for that service].",
        ],
        approval: "What Denula offers when it cancels must be approved by management.",
      },
      {
        heading: "Events outside anyone's control (force majeure)",
        blocks: [
          "Neither you nor we are responsible for failing to perform because of events outside reasonable control, such as natural disasters, epidemics, war, civil unrest, strikes, government action, border closures or supplier failure. We will work with you on the options available, such as postponement.",
        ],
      },
    ],
  },
  {
    slug: "customer-protection",
    title: "Customer Protection Policy",
    group: "Customer policies",
    summary: "Our commitments to treat customers fairly.",
    sections: [
      {
        heading: "Our commitments",
        blocks: [
          {
            list: [
              "Clear written quotations that show our charges separately from third-party and government fees.",
              "Honest descriptions of goods and services. Samples and illustrations are labelled.",
              "No pressure selling and no guarantees we cannot keep, including visa outcomes.",
              "Protection of your personal information, as described in our Privacy Policy.",
              "A clear way to complain, as described in our Complaints Handling Policy.",
            ],
          },
        ],
      },
      {
        heading: "Protecting you from fraud",
        blocks: [
          `We will never ask for your passwords, card PIN or one-time codes. Before paying, check that the bank account belongs to ${NAME}. If anything looks suspicious, call us on ${PHONE}.`,
        ],
      },
      {
        heading: "Your statutory rights",
        blocks: ["These commitments are in addition to your rights under Sri Lankan consumer law, including the Consumer Affairs Authority Act No. 9 of 2003."],
      },
    ],
  },
  {
    slug: "customer-service-policy",
    title: "Customer Service Policy",
    group: "Customer policies",
    summary: "How to reach us and what to expect.",
    sections: [
      {
        heading: "How to reach us",
        blocks: [
          {
            list: [
              `Telephone: ${COMPANY.phones.join(", ")}`,
              `Email: ${COMPANY.emails.join(", ")}`,
              `Office: ${ADDRESS}`,
              "Website: send an enquiry or book an appointment (Monday to Saturday, 09:00-17:00 Sri Lanka time).",
            ],
          },
        ],
      },
      {
        heading: "Response times",
        approval: "Target response times must be approved by management before they are published.",
        blocks: ["[To be confirmed: the time within which we aim to reply to enquiries and messages.]"],
      },
      {
        heading: "Languages",
        blocks: ["[To be confirmed: the languages in which we can serve customers, for example Sinhala, Tamil and English.]"],
      },
    ],
  },
  {
    slug: "customer-agreement",
    title: "Customer Agreement",
    group: "Customer policies",
    summary: "A summary of the documents that make up our agreement with you.",
    sections: [
      {
        heading: "What makes up the agreement",
        blocks: [
          "When you buy a service from us, the agreement between you and Denula is made up of:",
          {
            list: [
              "your written quotation, invoice or contract (this comes first if anything conflicts);",
              "our Terms and Conditions;",
              "our Booking, Payment, Cancellation and Refund policies;",
              "for visa help, our Visa & Immigration Disclaimer;",
              "for your account, our Account Registration Terms.",
            ],
          },
        ],
      },
      {
        heading: "Division-specific terms",
        approval: "Each division (import, export, construction, real estate, tours, transport) needs its own contract terms prepared with legal advice.",
        blocks: ["[To be confirmed: standard contract terms for each division.]"],
      },
    ],
  },
  {
    slug: "complaints-handling",
    title: "Complaints Handling Policy",
    group: "Customer policies",
    summary: "How to complain and how we deal with complaints.",
    sections: [
      {
        heading: "How to complain",
        blocks: [
          `Email ${EMAIL}, write to us at ${ADDRESS}, call ${PHONE}, or send a message through the Contact page with the subject "Complaint". Please include your name, contact details, reference number and what happened.`,
        ],
      },
      {
        heading: "What happens next",
        blocks: [
          {
            list: [
              "Acknowledgement: we confirm that we received your complaint and give you a reference.",
              "Investigation: a staff member who was not involved looks into it and may ask you for more information.",
              "Resolution: we write to you with our findings and what we will do.",
              "Escalation: if you are not satisfied, you can ask for the complaint to be reviewed by a director.",
            ],
          },
        ],
      },
      {
        heading: "Timescales",
        approval: "Acknowledgement and resolution timescales must be approved by management.",
        blocks: ["[To be confirmed: how quickly complaints are acknowledged and answered.]"],
      },
      {
        heading: "If you are still not satisfied",
        blocks: [
          "You can contact the Consumer Affairs Authority of Sri Lanka, or for personal-data complaints the Data Protection Authority of Sri Lanka. This does not affect your right to go to court.",
        ],
      },
    ],
  },
  {
    slug: "account-terms",
    title: "Account Registration Terms",
    group: "Customer policies",
    summary: "The rules for your Denula website account and member card.",
    sections: [
      {
        heading: "Who can register",
        blocks: [
          "Anyone aged 18 or over can create an account. When you register you also receive a free Denula member card.",
        ],
        approval: "The minimum age and the membership card rules (points, tiers, benefits) must be approved by management.",
      },
      {
        heading: "Accurate information",
        blocks: ["Give your real name and contact details and keep them up to date in My account. We may refuse or close accounts that use false details."],
      },
      {
        heading: "Account security",
        blocks: [
          "Choose a strong password of at least 8 characters and do not share it. Passwords are stored only in encrypted (hashed) form; we cannot see them. Tell us straight away if you think someone else has used your account.",
          "\"Remember me\" keeps you signed in on that device for up to 30 days. Do not use it on shared computers.",
        ],
      },
      {
        heading: "Your responsibilities",
        blocks: ["You are responsible for what is done with your account. Do not use it for anything unlawful or against our Website Acceptable Use Policy."],
      },
      {
        heading: "Closing your account",
        blocks: [
          `You can ask us to close your account at any time by emailing ${EMAIL}. We may suspend or close an account that breaks these terms. Records we must keep by law (for example invoices) are kept after closure, as explained in our Data Protection Policy.`,
        ],
      },
    ],
  },
  {
    slug: "electronic-communications",
    title: "Electronic Communications Policy",
    group: "Customer policies",
    summary: "How we communicate with you electronically.",
    sections: [
      {
        heading: "Agreeing to electronic communication",
        blocks: [
          "When you send an enquiry, book an appointment or create an account, you agree that we can reply and send you service messages (such as confirmations and reminders) by email, phone, SMS or messaging apps. Under the Electronic Transactions Act No. 19 of 2006, these electronic messages and records are as valid as paper ones.",
        ],
      },
      {
        heading: "Marketing messages",
        blocks: [
          "We send marketing messages (offers and news) only if you have agreed to receive them. You can stop them at any time by replying STOP, using the unsubscribe link or emailing us.",
        ],
      },
      {
        heading: "Be careful of fake messages",
        blocks: [
          `Our emails come from the denulainternational.com domain. We never ask for passwords, PINs or one-time codes, and never ask you to pay into a personal bank account. If in doubt, call us on ${PHONE}.`,
        ],
      },
    ],
  },

  // ─────────────────────────── WEBSITE ────────────────────────────
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    group: "Website",
    summary: "What personal information we collect, why, and your rights.",
    sections: [
      {
        heading: "Who we are",
        blocks: [
          `${NAME}, ${ADDRESS}, is responsible (the "controller") for the personal data described here. Questions about privacy: ${orPending(COMPANY_LEGAL.privacyContact)} or ${EMAIL}.`,
          "This policy is written to follow the Personal Data Protection Act No. 9 of 2022 of Sri Lanka.",
        ],
      },
      {
        heading: "What we collect",
        blocks: [
          {
            list: [
              "Account: first and last name, email, phone number (optional), password (stored only as a hash), profile photo (optional), member card details and points.",
              "Enquiries and appointments: name, email, phone, country, the service you are interested in, the subject and your message, and appointment date and type.",
              "Reviews: your rating, title and text, shown on the website with your name.",
              "Chat assistant: the messages you type into the chat.",
              "Customer records: quotations, orders, bookings, payments and documents you give us for a service (for example passport copies for a tour or visa).",
              "Technical data: a sign-in cookie, and basic logs (such as IP address, browser and pages requested) kept by our hosting provider for security.",
            ],
          },
          "We do not currently use analytics or advertising cookies, and we do not sell personal data.",
        ],
      },
      {
        heading: "Why we use it (purpose and legal basis)",
        blocks: [
          {
            list: [
              "To answer enquiries, give quotations and provide the services you ask for (contract / steps before a contract).",
              "To run your account and member card (contract).",
              "To keep accounting and tax records (legal obligation).",
              "To keep the website secure and prevent fraud (legitimate interests).",
              "To send marketing, only with your consent.",
            ],
          },
        ],
      },
      {
        heading: "Who we share it with",
        blocks: [
          "Our staff who need it; suppliers needed for your service (for example airlines, hotels, shipping companies, embassies); our IT service providers listed in the Third-Party Services Disclaimer; and authorities when the law requires.",
        ],
      },
      {
        heading: "Data stored outside Sri Lanka",
        blocks: [
          "Our website and database are hosted by service providers whose servers can be outside Sri Lanka (for example in Singapore or the United States). Messages to the chat assistant are processed by Anthropic. We use providers that protect data with security measures such as encryption.",
        ],
        approval: "Cross-border transfers must be checked against the rules made under the Personal Data Protection Act.",
      },
      {
        heading: "How long we keep it",
        approval: "Retention periods must be approved by management with legal advice.",
        blocks: [
          "[To be confirmed: retention periods, for example enquiries for 2 years after the last contact, customer and accounting records for the period required by tax law, closed accounts for a limited period.]",
        ],
      },
      {
        heading: "Your rights",
        blocks: [
          "You can ask to see the personal data we hold about you, to correct it, to delete it, or to withdraw consent, and you can object to some uses. Email us to make a request; we may need to confirm your identity. You can also complain to the Data Protection Authority of Sri Lanka.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "Data is sent over encrypted connections (HTTPS). Passwords are hashed. Staff access is limited by role. Uploaded customer documents are stored privately, not on the public website.",
        ],
      },
      { heading: "Cookies", blocks: ["See our Cookie Policy."] },
      contactSection("privacy enquiries"),
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    group: "Website",
    summary: "The cookies and similar storage this website uses.",
    sections: [
      {
        heading: "What cookies are",
        blocks: ["Cookies are small files a website stores in your browser. Similar storage (\"local storage\") keeps small settings on your device."],
      },
      {
        heading: "Necessary cookies (always on)",
        blocks: [
          {
            list: [
              "denula-login-token: keeps you signed in. Deleted when you close the browser, or kept up to 30 days if you tick \"Remember me\".",
              "denula-pin-device: used only on the staff admin portal for quick PIN sign-in.",
              "Google sign-in state: a short-lived cookie (10 minutes) used only while signing in with Google, if offered.",
            ],
          },
        ],
      },
      {
        heading: "Settings stored on your device",
        blocks: [
          {
            list: [
              "Your cookie choices (so we do not ask again).",
              "Your email address, only if you tick \"Remember my email on this device\".",
            ],
          },
        ],
      },
      {
        heading: "Analytics and marketing cookies",
        blocks: [
          "We do not use analytics or marketing cookies at the moment. If we add them, they will only be used after you allow them in the cookie settings, and this policy will be updated first.",
        ],
      },
      {
        heading: "Your choices",
        blocks: [
          "Use \"Cookie preferences\" at the bottom of every page to change or withdraw your choices. You can also delete cookies in your browser settings; if you delete the sign-in cookie you will be signed out.",
        ],
      },
    ],
  },
  {
    slug: "data-protection",
    title: "Data Protection Policy",
    group: "Website",
    summary: "How Denula protects personal data internally.",
    sections: [
      {
        heading: "Principles",
        blocks: [
          "We process personal data lawfully, fairly and openly; only for clear purposes; keeping only what we need; keeping it accurate; keeping it no longer than necessary; and keeping it secure. These follow the Personal Data Protection Act No. 9 of 2022.",
        ],
      },
      {
        heading: "Security measures in place",
        blocks: [
          {
            list: [
              "Encrypted connections (HTTPS) for the website and admin portal.",
              "Hashed passwords; sign-in cookies that scripts cannot read (httpOnly).",
              "Role-based access: staff see only the areas their role allows; customers cannot open the admin portal.",
              "Customer documents stored privately, outside the public website, and downloaded only by authorised staff.",
              "An audit log of important staff actions.",
              "Database backup and restore tools.",
            ],
          },
        ],
      },
      {
        heading: "Responsibilities",
        approval: "Management must appoint a person responsible for data protection (a Data Protection Officer if the Act requires one).",
        blocks: ["[To be confirmed: name and contact of the person responsible for data protection.]"],
      },
      {
        heading: "Data breaches",
        approval: "A breach response procedure must be approved by management.",
        blocks: [
          "If personal data is lost or exposed, we will contain it, assess the risk, and notify the Data Protection Authority and affected people where the law requires.",
        ],
      },
      {
        heading: "Retention and deletion",
        approval: "Retention periods must be approved by management.",
        blocks: ["[To be confirmed: a retention schedule for each type of record.]"],
      },
    ],
  },
  {
    slug: "acceptable-use",
    title: "Website Acceptable Use Policy",
    group: "Website",
    summary: "What you may and may not do on this website.",
    sections: [
      {
        heading: "Please do not",
        blocks: [
          {
            list: [
              "break any law, or help anyone else do so, using the website;",
              "send false enquiries, spam, or reviews that are untrue, offensive or about services you did not use;",
              "upload viruses or harmful files, or try to get into accounts, the admin portal or systems you are not allowed to use;",
              "overload the website, or copy its content automatically in bulk;",
              "pretend to be someone else, or pretend to be Denula.",
            ],
          },
        ],
      },
      {
        heading: "What we may do",
        blocks: [
          "We may remove content, refuse reviews, block access or close accounts that break this policy, and report unlawful activity to the authorities, including under the Computer Crimes Act No. 24 of 2007.",
        ],
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility Statement",
    group: "Website",
    summary: "Our aim to make the website usable by everyone.",
    sections: [
      {
        heading: "Our aim",
        blocks: [
          "We want everyone to be able to use this website. We aim to follow the Web Content Accessibility Guidelines (WCAG) 2.1 level AA where we reasonably can.",
        ],
      },
      {
        heading: "What we do",
        blocks: [
          {
            list: [
              "Text alternatives for the logo and meaningful images.",
              "Pages that work on phones, tablets and computers, and with browser zoom.",
              "Forms with labels, and buttons you can reach with the keyboard.",
            ],
          },
        ],
      },
      {
        heading: "Known limitations",
        blocks: [
          "Some animated and 3D parts of the home page may be harder to use with assistive technology. The same information is available as text on the service pages. This statement has not yet been checked by an independent accessibility audit.",
        ],
      },
      {
        heading: "Need help or found a problem?",
        blocks: [`Call ${PHONE} or email ${EMAIL} and we will give you the information in another way.`],
      },
    ],
  },
];

export const LEGAL_GROUPS: LegalGroup[] = ["Legal", "Customer policies", "Website", "Compliance"];

export function legalDoc(slug: string) {
  return LEGAL_DOCS.find((d) => d.slug == slug);
}

export function docMeta(doc: LegalDoc) {
  return {
    version: doc.version ?? LEGAL_META.version,
    lastUpdated: doc.lastUpdated ?? LEGAL_META.lastUpdated,
    effective: doc.effective ?? LEGAL_META.effective,
  };
}
