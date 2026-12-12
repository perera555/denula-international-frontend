import Link from "next/link";
import { COMPANY, DIVISIONS, orPending, telLink } from "@/lib/company";
import { getCompanyLegal } from "@/lib/legal-live";
import { CookiePreferencesButton } from "./CookieConsent";
import CurrentYear from "./CurrentYear";

const COLUMNS = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/#services", label: "Our services" },
      { href: "/team", label: "Team & directors" },
      { href: "/gallery", label: "Gallery" },
      { href: "/reviews", label: "Reviews" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    title: "Customer support",
    links: [
      { href: "/help", label: "Help Centre" },
      { href: "/help#faqs", label: "FAQs" },
      { href: "/appointments", label: "Book an appointment" },
      { href: "/contact", label: "Customer support" },
      { href: "/legal/complaints-handling", label: "Complaints" },
      { href: "/login", label: "Sign in" },
      { href: "/register", label: "Create account" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/terms-and-conditions", label: "Terms & Conditions" },
      { href: "/legal/privacy-policy", label: "Privacy Policy" },
      { href: "/legal/cookie-policy", label: "Cookie Policy" },
      { href: "/legal/refund-policy", label: "Refund Policy" },
      { href: "/legal/cancellation-policy", label: "Cancellation Policy" },
      { href: "/legal/disclaimer", label: "Disclaimer" },
      { href: "/legal", label: "All legal documents" },
    ],
  },
  {
    title: "Compliance",
    links: [
      { href: "/legal/licences", label: "Licences & Registrations" },
      { href: "/legal/licences", label: "Certifications" },
      { href: "/legal/regulatory-information", label: "Regulatory Information" },
      { href: "/legal/visa-disclaimer", label: "Visa Disclaimer" },
      { href: "/legal/data-protection", label: "Data Protection" },
    ],
  },
];

export default async function Footer() {
  const COMPANY_LEGAL = await getCompanyLegal();
  return (
    <footer className="relative mt-28 overflow-hidden bg-navy text-white print:hidden">
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue/30 blur-3xl" />
      <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-10 pt-16 lg:grid-cols-[1.4fr_2.6fr]">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/denula-logo.png" alt="Denula International logo" width={52} height={52} className="h-13 w-13 rounded-2xl bg-white p-1" />
            <p className="font-display text-xl font-semibold">
              Denula <span className="text-metal">International</span> (Pvt) Ltd
            </p>
          </div>
          <address className="mt-6 space-y-2 text-sm not-italic text-white/75">
            <p>📍 {COMPANY.address}</p>
            <p className="flex flex-wrap gap-x-3 gap-y-1">
              <span aria-hidden>📞</span>
              {COMPANY.phones.map((phone) => (
                <a key={phone} href={telLink(phone)} className="hover:text-gold">{phone}</a>
              ))}
            </p>
            {COMPANY.emails.map((email) => (
              <p key={email}>
                <span aria-hidden>✉️</span> <a href={`mailto:${email}`} className="hover:text-gold">{email}</a>
              </p>
            ))}
            <p><span aria-hidden>🌐</span> {COMPANY.website}</p>
          </address>
          {COMPANY_LEGAL.social.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Social media">
              {COMPANY_LEGAL.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link href="/appointments" className="btn-3d btn-gold mt-6">Book an appointment</Link>

          <p className="mb-3 mt-8 text-xs font-bold uppercase tracking-[0.25em] text-gold">Services</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
            {DIVISIONS.map((d) => (
              <li key={d.href}><Link href={d.href} className="transition hover:text-gold">{d.title}</Link></li>
            ))}
            <li><Link href="/shop" className="transition hover:text-gold">Shop</Link></li>
          </ul>
          <p className="mb-2 mt-6 text-xs font-bold uppercase tracking-[0.25em] text-gold">Our group</p>
          <p className="text-sm text-white/70">{COMPANY.subsidiaries.join(" · ")}</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">{col.title}</p>
              <ul className="space-y-2.5 text-sm text-white/70">
                {col.links.map((l) => (
                  <li key={l.label}><Link href={l.href} className="transition hover:text-gold">{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {COMPANY_LEGAL.registeredName}. All rights reserved. Company registration number:{" "}
            {orPending(COMPANY_LEGAL.registrationNumber)}. Incorporated in {COMPANY_LEGAL.incorporationCountry}.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/legal/accessibility" className="hover:text-gold">Accessibility</Link>
            <Link href="/legal/copyright-notice" className="hover:text-gold">Copyright</Link>
            <Link href="/legal/acceptable-use" className="hover:text-gold">Acceptable use</Link>
            <CookiePreferencesButton className="hover:text-gold" />
          </div>
        </div>
      </div>
    </footer>
  );
}
