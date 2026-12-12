# Denula International — Deployment & Testing Report

**Date:** 12 December 2026

---

## 1. New pages

| Page | Address |
|---|---|
| Legal & Compliance (index) | /legal |
| 21 legal and policy documents | /legal/terms-and-conditions … /legal/accessibility (full list in [DENULA-LEGAL-COMPLIANCE.md](DENULA-LEGAL-COMPLIANCE.md)) |
| Licences, Registrations & Certifications | /legal/licences |
| Regulatory Information | /legal/regulatory-information |
| Help Centre & FAQs | /help |
| Careers | /careers |
| Page not found (branded) | any unknown address |
| Sitemap / robots | /sitemap.xml, /robots.txt |

## 2. Completed improvements

- Central company and legal details file with clear placeholders (`lib/company.ts`).
- 21 draft legal documents with version, dates, status, approval labels, print / save as PDF.
- Licences register (verified entries only) and regulatory checklist (`lib/compliance.ts`).
- Visa disclaimer on the Tours page and as a full document.
- Cookie consent banner (accept / reject / customise / withdraw) with policy version and time.
- Sign-up requires accepting the Terms, Account Terms and Privacy Policy; privacy notices on enquiry and appointment forms; "Remember me" off by default.
- New footer (Company, Customer support, Legal, Compliance, copyright year, registration number, accessibility, cookie preferences).
- "Create account" in the top menu; Admin button kept on one line.
- SEO: accurate title and description, Open Graph / Twitter data, Organization + LocalBusiness data, breadcrumbs, FAQ data, canonical addresses on new pages, sitemap, robots, Google / Bing verification support.
- Loading indicator on every page change; "skip to content" link.
- Security headers on the website and admin portal; admin not indexed by search engines.
- Removed remaining text about services Denula does not offer ("jobs abroad", "events").

## 3. Testing results

| Test | Result |
|---|---|
| TypeScript check — website | ✅ no errors |
| TypeScript check and production build — admin | ✅ no errors |
| Production build — website | ✅ 50 pages built (first attempt failed only because the backend was still starting; passed once the backend was up) |
| Every page in the sitemap (40 pages) | ✅ all return 200 |
| Every internal link found on every page (96 distinct links) | ✅ all work (141 checks passed) |
| Unknown legal page `/legal/does-not-exist` | ✅ shows "page not found" with `noindex`. Note: status code is 200 ("soft 404") because pages stream with a loading indicator; other unknown addresses return a true 404 |
| No GazelleKey text on any page | ✅ |
| Menu clicks in a real browser (production build) | ✅ Home, About, Team, Gallery, Contact, Import, Export, Sign in, Create account all navigate |
| Sign up → sign in → account page → sign out (through the website) | ✅ (tested earlier with a temporary account, deleted afterwards) |
| Customer account refused by admin dashboard | ✅ 403 |
| Admin button opens admin sign-in form | ✅ |
| Cookie banner shows on first visit | ✅ (seen in browser screenshot) |
| Legal pages print to PDF without menu, footer, chat or banner | ✅ 23 PDFs produced |
| Database | ✅ no schema changes made; no data deleted |

**Not tested in this session:** phones and tablets on real devices (layouts are responsive; check before launch), Accept / Reject / Customise clicks in the banner on a real device, Google sign-in, e-mail/SMS notifications.

## 4. Environment variables

No existing variables were changed. New, optional variables for the **website** in Vercel:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | the public website address, e.g. `https://www.denulainternational.com` (default: `https://denula-international-web.vercel.app`). Used for the sitemap, canonical addresses and search data |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | code from Google Search Console (optional) |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | code from Bing Webmaster Tools (optional) |

Existing: `BACKEND_URL`, `NEXT_PUBLIC_ADMIN_URL` (website); `BACKEND_URL`, `NEXT_PUBLIC_WEBSITE_URL` (admin).

## 5. Local ports (development)

| App | Port | Start |
|---|---|---|
| Backend | 3200 | `npm run dev` in `denuala-international` |
| Admin portal | 3201 | `npm run dev` in `denula-international-admin` |
| Website | 3000 | `npm run dev` in `denula-international-web` |

In development mode the first visit to each page compiles it, which can take several seconds; the loading indicator now shows during that time. The production site does not have this delay.

## 6. Deployment status

Changes are committed and pushed to the `main` branch of the website and admin repositories; Vercel builds and deploys `main` automatically. Keep the backend running while Vercel builds the website (pages are pre-built with live data).

## 7. Remaining work (recommended next steps)

| Priority | Work | Estimate |
|---|---|---|
| High | Lawyer review of the 23 PDFs; management decisions listed in the Legal & Compliance report | company |
| High | Rate limiting on sign-in, sign-up and forms (backend) | ~2 h |
| High | Confirm or change the "work visas" advert (SLBFE licence question) | company |
| Medium | **Admin management (Phase 11):** edit company details, policies (versions, effective dates, publish / unpublish), licence records with certificate upload, complaints view, compliance reminders — needs new backend tables and admin screens, with audit log | 1–2 days |
| Medium | Record cookie consent and accepted policy versions against customer accounts (backend table) | ~3 h |
| Medium | Password reset by email | ~3 h |
| Medium | Gallery speed: one combined request instead of 12 | ~1 h |
| Low | Content Security Policy; full phone/tablet test; independent accessibility check | ~0.5 day |
