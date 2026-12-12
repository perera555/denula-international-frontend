# Denula International — Legal & Compliance Report

**Company:** Denula International (Pvt) Ltd
**Date:** 12 December 2026
**Status of all documents:** DRAFT, version 0.1. Not yet approved by management or reviewed by a lawyer.

> This report and the documents it describes were prepared to help management and the company's lawyer. They are not legal advice. Laws listed "may apply" and must be confirmed by a qualified Sri Lankan lawyer.

---

## 1. Where everything is

| What | Website page | Source file |
|---|---|---|
| Legal & Compliance home | `/legal` | `app/legal/page.tsx` |
| Each document | `/legal/<name>` | text in `lib/legal.ts` |
| Version, dates, draft/approved status | shown on every document | `lib/legal-meta.ts` |
| Company legal details | footer, legal pages, search data | `COMPANY_LEGAL` in `lib/company.ts` |
| Licences & registrations | `/legal/licences` | `LICENCES` in `lib/compliance.ts` |
| Regulatory checklist | `/legal/regulatory-information` | `REQUIREMENTS` in `lib/compliance.ts` |
| PDFs for the lawyer | — | `Downloads/Denula Legal Documents - for lawyer review/` |

Every document page has **version, last updated date, effective date ("On approval" until set), status**, a **Print / Save as PDF** button, the company contact details, and works on phones.

## 2. Documents created (21)

| # | Document | Address |
|---|---|---|
| 1 | Terms and Conditions | /legal/terms-and-conditions |
| 2 | Disclaimer | /legal/disclaimer |
| 3 | Intellectual Property Policy | /legal/intellectual-property |
| 4 | Copyright Notice | /legal/copyright-notice |
| 5 | Third-Party Services Disclaimer | /legal/third-party-services |
| 6 | Visa & Immigration Disclaimer | /legal/visa-disclaimer |
| 7 | Booking Policy | /legal/booking-policy |
| 8 | Payment Policy | /legal/payment-policy |
| 9 | Refund Policy | /legal/refund-policy |
| 10 | Cancellation Policy | /legal/cancellation-policy |
| 11 | Customer Protection Policy | /legal/customer-protection |
| 12 | Customer Service Policy | /legal/customer-service-policy |
| 13 | Customer Agreement | /legal/customer-agreement |
| 14 | Complaints Handling Policy | /legal/complaints-handling |
| 15 | Account Registration Terms | /legal/account-terms |
| 16 | Electronic Communications Policy | /legal/electronic-communications |
| 17 | Privacy Policy | /legal/privacy-policy |
| 18 | Cookie Policy | /legal/cookie-policy |
| 19 | Data Protection Policy | /legal/data-protection |
| 20 | Website Acceptable Use Policy | /legal/acceptable-use |
| 21 | Accessibility Statement | /legal/accessibility |

Plus: **Licences, Registrations & Certifications** (`/legal/licences`) and **Regulatory Information** (`/legal/regulatory-information`).

### How drafts are marked
- A yellow **"Draft for review"** box on every document.
- Sections that are **proposals** carry a **"Requires management approval"** label and a note explaining what must be decided.
- Missing facts appear as yellow **`[To be confirmed: …]`** or **"To be provided by management"**.
- Sections without a label describe what the website actually does today (checked against the code).

### Promises deliberately NOT made
No refund amounts or refund periods, no cancellation charges, no response or complaint timescales, no data-retention periods, no visa outcomes or processing times, no liability limits, no licences or accreditations. All of these are marked for management approval.

## 3. Management actions required

### Missing company information
| Item | Where to enter it |
|---|---|
| Company registration number (Registrar of Companies) | `registrationNumber` in `lib/company.ts` |
| Registered address (as on the certificate of incorporation) | `registeredAddress` |
| Taxpayer Identification Number (TIN) | `taxIdentificationNumber` |
| VAT registration number (if registered) | `vatRegistrationNumber` |
| Customer-support email (if different from info@) | `supportEmail` |
| Privacy / data-protection contact person | `privacyContact` |
| Social media page addresses | `social` |
| Bank account shown on invoices | Payment Policy |

### Policy decisions
1. Accepted payment methods; whether card payments (PayHere / Stripe, already supported by the backend) will be switched on.
2. Deposits and when a booking becomes binding, per division.
3. Cancellation deadlines and charges, per service type.
4. Refund eligibility, deductions and processing time.
5. What Denula offers when it cancels a service itself.
6. Late-payment consequences.
7. Customer-service response times; complaint acknowledgement and resolution times.
8. Data-retention periods for each type of record.
9. Appoint a person responsible for data protection (Data Protection Officer if required by the PDPA).
10. Data-breach response procedure.
11. Liability limits, governing law and courts (with the lawyer).
12. Minimum age for accounts; member-card rules (points, tiers, benefits).
13. Whether Denula offers **work-visa or overseas-job** help (a website advert currently says "Tourist, work and student visas"). If yes, an SLBFE licence is needed; if no, change the advert.
14. Division-specific contract terms (import, export, construction, real estate, tours, transport).
15. Source and licence of every stock photo used on the website.

### Approving a document (how to publish)
1. Lawyer reviews the PDF; management decides the marked items.
2. Edit the text in `lib/legal.ts` (replace `[To be confirmed: …]`, remove `approval` notes that were decided).
3. In `lib/legal-meta.ts` set `version` (e.g. `"1.0"`), `lastUpdated`, `effective` and `status: "Approved"`. The draft notices disappear and the cookie banner asks visitors again (new policy version).
4. Deploy. The PDF from "Print / Save as PDF" always matches the published page.

## 4. Licences and regulatory requirements (to verify)

The full checklist (20 items, each "To verify") is on `/legal/regulatory-information`. The main ones by service:

| Service | Requirement that may apply | Authority |
|---|---|---|
| Whole company | Incorporation, annual returns (Companies Act No. 7 of 2007) | Registrar of Companies |
| Whole company | TIN; VAT if over threshold | Inland Revenue Department |
| Office | Local trade licence | Kaduwela Municipal Council |
| Tours | Travel agent / tour operator registration (Tourism Act No. 38 of 2005) | SLTDA |
| Air tickets | Airline appointment / IATA or via consolidator | Airlines / IATA |
| Work visas / jobs abroad | Foreign employment agency licence (Act No. 21 of 1985) | SLBFE |
| Gems | Gem dealer and export licences (Act No. 50 of 1993) | NGJA |
| Imports / exports | Importer registration, licences, customs | Imports & Exports Control Dept; Customs |
| Construction | Contractor registration and grading (Act No. 33 of 2014) | CIDA |
| Real estate | Condominium approvals (Apartment Ownership Law No. 11 of 1973) | CMA, UDA, local authority |
| Vehicle hire | Registration, revenue licences, insurance | Dept. of Motor Traffic |
| Personal data | PDPA No. 9 of 2022 compliance | Data Protection Authority |
| Consumers | Fair trading, complaints (Act No. 9 of 2003) | Consumer Affairs Authority |
| E-commerce | Electronic Transactions Act No. 19 of 2006 | ICTA |
| Foreign payments | Foreign Exchange Act No. 12 of 2017 | Central Bank (via banks) |
| Customers abroad | Their own laws may apply (e.g. EU GDPR) | Customer's country |

**Rules followed:** no licence is shown as held until management adds a verified record; no government logos or accreditation badges are used.

### Adding a verified licence
Add an entry to `LICENCES` in `lib/compliance.ts` only after checking the original certificate: name, issuing authority, number, country, issue date, expiry date, and the date it was verified. It then appears on `/legal/licences` with its status.

## 5. Cookie consent

- Banner on first visit: **Accept all**, **Reject optional**, **Customise** (Necessary always on; Analytics; Marketing).
- **Cookie preferences** link in the footer of every page to change or withdraw consent.
- The choice is stored in the visitor's browser with the **policy version** and **timestamp**; a new policy version asks again.
- The site uses **no analytics or marketing cookies** today. `hasConsent("analytics")` / `hasConsent("marketing")` in `components/CookieConsent.tsx` must gate any such script added later.
- **Not yet done:** recording consent on the server against a customer account (needs a new database table in the backend; see the Deployment report, follow-up work).

## 6. Terms acknowledgement

- Create account: a required checkbox to agree to the Terms and Conditions, Account Registration Terms and Privacy Policy.
- Enquiry and appointment forms: a notice linking to the Privacy Policy.
- **Not yet done:** storing which policy version each customer accepted (backend change, follow-up work).
