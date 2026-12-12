# Denula International — Security Report

**Date:** 12 December 2026
**Scope:** website, admin portal and backend API of Denula International (Pvt) Ltd.
**Method:** code review of all three projects and live tests against the running apps (sign-up, sign-in, sign-out, admin access with a customer account, every public page and link).

---

## 1. Summary

| Area | Status |
|---|---|
| HTTPS | ✅ Vercel serves HTTPS; HSTS header added (website and admin) |
| Passwords | ✅ Hashed with bcrypt by the backend; never stored or shown in plain text |
| Sessions | ✅ httpOnly, `SameSite=Lax`, `Secure` in production; Denula-only cookie name `denula-login-token`; 1 day / browser session, 30 days only if "Remember me" is ticked (now unticked by default) |
| Role-based access | ✅ Backend checks role and privileges on every request from the database (a ban or role change works immediately). Tested: a customer account is refused by the admin dashboard (403) |
| Admin sign-in | ✅ The website's Admin button always opens the sign-in form (old session signed out); admin pages send `noindex` |
| Server-side validation | ✅ Request bodies validated with zod schemas in the backend routes |
| SQL injection | ✅ All database access through Prisma (parameterised). The only raw SQL is in the backup tool and uses table names read from the database itself, not user input |
| XSS | ✅ React escapes all output. The only raw HTML inserted is search-engine JSON built from fixed company data |
| CSRF | ✅ Mitigated: `SameSite=Lax` cookies are not sent on cross-site POST requests, and the API expects JSON |
| File uploads | ✅ Type checked (JPEG, PNG, WebP; PDF only where documents are allowed), size limited, stored with generated names; path tricks (`../`) blocked |
| Customer documents | ✅ Stored privately (Vercel Blob or a private folder), downloaded only through an authorised API route, never from the public website |
| Error handling | ✅ Errors return a short message; stack traces and database details are not sent to the browser |
| Secrets | ✅ No secrets in `NEXT_PUBLIC_*` variables (only public URLs and search verification codes); no `.env` file in any Git repository (only `.env.example` templates) |
| Spam | ✅ Hidden "honeypot" field on enquiry, appointment and review forms |
| Audit log | ✅ Important staff actions recorded (`AuditLog` table) |
| Backup | ✅ Backup and restore tools in the admin portal and backend scripts |
| Security headers | ✅ Added now: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` |
| **Rate limiting** | ⚠️ Only on PIN sign-in and the chat assistant. **Missing on password sign-in, sign-up, enquiries and appointments** |
| Content Security Policy | ⚠️ Not set (needs testing with the 3D home page and map before switching on) |
| Data retention | ⚠️ No automatic deletion; periods must first be decided by management |

## 2. Changes made in this work

1. Security headers on every page of the website and admin portal.
2. Admin portal: `X-Robots-Tag: noindex`, `X-Frame-Options: DENY`.
3. "Remember me" unticked by default on the website (already done on the admin).
4. Cookie consent banner; no tracking scripts are loaded.
5. Earlier (handover): Denula-only cookie names so sign-ins never mix with another company's apps on the same computer; Admin button always asks for sign-in.

## 3. Recommendations (in priority order)

1. **Rate-limit password sign-in, sign-up, enquiries and appointments** in the backend (for example 10 attempts per 15 minutes per IP and per email). On Vercel use a shared store (Upstash Redis / Vercel KV) so limits apply across server instances. *High priority, about 2 hours.*
2. **Password reset by email**: customers who forget their password must currently contact the office.
3. **Content Security Policy**: add in report-only mode first, then enforce.
4. **Data retention**: once management decides the periods, add a scheduled clean-up of old enquiries and closed accounts.
5. **Staff accounts**: require strong passwords and PINs; remove leavers' accounts the same day; review the audit log monthly.
6. **Backups**: confirm Neon's automatic backups / point-in-time restore are on, and test a restore every quarter.
7. **Secrets**: rotate `JOSE_SECRET` and database passwords if anyone who had access leaves; keep them only in Vercel environment settings.
8. **Dependencies**: run `npm audit` monthly and update Next.js for security releases.

## 4. Never expose

Database URLs and passwords, `JOSE_SECRET`, API keys (Anthropic, Stripe, PayHere, Notify.lk, Google), sign-in tokens, customer documents. None of these is exposed today; keep them out of `NEXT_PUBLIC_*` variables and out of Git.
