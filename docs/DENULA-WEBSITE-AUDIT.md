# Denula International — Website Audit

**Company:** Denula International (Pvt) Ltd
**Date of audit:** 12 December 2026
**Scope:** customer website (`denula-international-frontend`), its connection to the Denula backend (`denula-international-backend`) and the admin portal (`denula-international-admin`).

Related reports: [Legal & compliance](DENULA-LEGAL-COMPLIANCE.md) · [Security](DENULA-SECURITY-REPORT.md) · [Deployment & testing](DENULA-DEPLOYMENT-REPORT.md)

---

## 1. How the system fits together

| Part | Technology | Local address | Live address |
|---|---|---|---|
| Customer website | Next.js 16, React 19, Tailwind CSS 4 | http://localhost:3000 | https://denula-international-web.vercel.app |
| Admin portal | Next.js 16 | http://localhost:3201 | https://denula-international-admin.vercel.app |
| Backend API | Next.js 16 route handlers, Prisma 7 | http://localhost:3200 | set in each app's `BACKEND_URL` |
| Database | Neon PostgreSQL (Asia Pacific, Singapore region) | — | — |

The website and admin never talk to the database directly. Every `/api/*` request from the browser goes to the website (or admin) and is forwarded to the backend, so sign-in cookies stay on each site's own domain.

Denula is completely separate from the GazelleKey International system (its own backend, admin, website, database, ports and cookie names).

## 2. Pages before this work

Home, About, Team (Directors redirect here), Gallery, Reviews, Contact, Appointments, Shop, Import, Export, Construction, Real Estate, Tours, Transport, Sign in, Create account, My account.

## 3. Business services found on the site

Import (vehicles, spare parts, gems) · Export (gems) · Construction · Real Estate · Inbound / Outbound Tours · Transport Service (heavy vehicle and machinery hire) · Shop (ordered by enquiry).

**Not offered on the website:** online payment (no checkout; orders and services are priced by quotation), analytics or marketing cookies.

## 4. Customer data collected

| Where | Data |
|---|---|
| Create account | first and last name, email, phone (optional), password (hashed by the backend) |
| My account | profile photo (upload), member card |
| Enquiry form | name, email, phone, country, service, subject, message |
| Appointment form | name, email, phone, subject, message, date/time, type |
| Reviews | rating, title, text (shown publicly with the customer's name) |
| Chat assistant | typed messages (sent to Anthropic's AI service when switched on) |

Forms use a hidden "honeypot" field against spam bots.

## 5. Findings

### Fixed in this work

| # | Finding | Fix |
|---|---|---|
| 1 | Search-engine title and description advertised "jobs abroad, visas and overseas jobs, events" — services of another company (GazelleKey), not Denula | Replaced with Denula's real services |
| 2 | Chat greeting offered "visas, jobs abroad" | Now lists Denula's services |
| 3 | No legal pages at all (no terms, privacy or cookie policy) | 21 draft documents + Legal & Compliance section |
| 4 | No sitemap or robots file | `sitemap.xml` and `robots.txt` added |
| 5 | No company / organisation data for search engines | Organization + LocalBusiness data (real details only), breadcrumbs on legal pages, FAQ data on Help page |
| 6 | No sharing preview (Open Graph / Twitter) or site address set | Added, with the Denula logo |
| 7 | No cookie consent | Consent banner with accept / reject / customise and "Cookie preferences" in the footer |
| 8 | Sign-up did not ask customers to accept terms or privacy policy | Required checkbox linking to the terms, account terms and privacy policy |
| 9 | "Remember me" (30-day sign-in) was ticked by default | Now off by default |
| 10 | Enquiry and appointment forms had no privacy notice | Short notice with link added |
| 11 | Clicking a menu link showed nothing while the next page loaded (looked like the menu was broken, especially in development mode) | Loading indicator added for every page |
| 12 | Footer had no legal, support or compliance links | New footer: Company, Customer support, Legal, Compliance, copyright with year, registration number, accessibility, cookie preferences |
| 13 | No Help Centre / FAQ or Careers page (needed by the footer) | `/help` and `/careers` added |
| 14 | No visa disclaimer where visa help is advertised | Notice on the Tours page + full Visa & Immigration Disclaimer |
| 15 | No "skip to content" link for keyboard users | Added |

### Needs management decision

| # | Finding | Why it matters |
|---|---|---|
| A | A default advert offers **"Tourist, work and student visas"** | Recruiting for jobs abroad requires a licence from the Sri Lanka Bureau of Foreign Employment. Confirm whether Denula offers work-visa help; if not, change the advert in Admin → Ads & banners. |
| B | Company registration number, TIN, registered address, privacy contact are unknown | Shown as "To be provided by management" until supplied (see `lib/company.ts`). |
| C | No licences verified yet | The Licences page shows "being verified" until management adds checked records (see `lib/compliance.ts`). |
| D | All legal documents are drafts | Must be reviewed by a Sri Lankan lawyer and approved before being treated as binding. |
| E | Payment methods, refund/cancellation rules, response times, retention periods | Marked "Requires management approval" in the documents. |
| F | Social media pages | None confirmed, so none are linked. |

### Other observations (not changed)

- **Gallery speed:** the gallery page makes 12 separate requests to the backend, each taking 4–9 seconds from the Singapore database. A single combined request would make it much faster.
- **Build depends on the backend:** the website pre-builds pages with live data. If the backend is slow or down while Vercel builds, the build can fail (seen once: "`use cache` function took too long" on `/import`). Keep the backend up when deploying, or lower the dependence on live data during builds.
- **Mobile layout:** pages use responsive layouts (tested at 1280 and 1440 px wide; the menu collapses below 1280 px). A full phone and tablet check is recommended before launch.
- **3D home page:** heavy (three.js). It works, but is the slowest part of the site on older phones.
- **No ESLint configuration** in the website project; type checking (`tsc`) is used instead.

## 6. Missing information list (for management)

See the table in [DENULA-LEGAL-COMPLIANCE.md](DENULA-LEGAL-COMPLIANCE.md#missing-company-information).
