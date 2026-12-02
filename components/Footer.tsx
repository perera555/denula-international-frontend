import Link from "next/link";
import { COMPANY, DIVISIONS, telLink } from "@/lib/company";

const COMPANY_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/shop", label: "Shop" },
  { href: "/reviews", label: "Reviews" },
  { href: "/appointments", label: "Book an appointment" },
  { href: "/contact", label: "Contact us" },
];

const ACCOUNT_LINKS = [
  { href: "/login", label: "Sign in" },
  { href: "/register", label: "Get your member card" },
  { href: "/account", label: "My account" },
];

export default function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden bg-navy text-white">
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue/30 blur-3xl" />
      <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/denula-logo.png" alt="Denula International logo" width={52} height={52} className="h-13 w-13 rounded-2xl bg-white p-1" />
            <p className="font-display text-xl font-semibold">
              Denula <span className="text-metal">International</span> (Pvt) Ltd
            </p>
          </div>
          <ul className="mt-6 space-y-2 text-sm text-white/75">
            <li>📍 {COMPANY.address}</li>
            <li className="flex flex-wrap gap-x-3 gap-y-1">
              <span>📞</span>
              {COMPANY.phones.map((phone) => (
                <a key={phone} href={telLink(phone)} className="hover:text-gold">{phone}</a>
              ))}
            </li>
            {COMPANY.emails.map((email) => (
              <li key={email}>
                ✉️ <a href={`mailto:${email}`} className="hover:text-gold">{email}</a>
              </li>
            ))}
            <li>🌐 {COMPANY.website}</li>
          </ul>
          <Link href="/appointments" className="btn-3d btn-gold mt-6">Book an appointment</Link>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">Services</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            {DIVISIONS.map((d) => (
              <li key={d.href}><Link href={d.href} className="transition hover:text-gold">{d.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">Company</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            {COMPANY_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">Our group</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            {COMPANY.subsidiaries.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mb-4 mt-8 text-xs font-bold uppercase tracking-[0.25em] text-gold">Account</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            {ACCOUNT_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="relative border-t border-white/10 py-6 text-center text-xs text-white/45">
        © {COMPANY.name}. All rights reserved.
      </p>
    </footer>
  );
}
