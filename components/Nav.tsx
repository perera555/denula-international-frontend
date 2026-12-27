"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DIVISIONS } from "@/lib/company";

// The company's website structure, shown in one nav bar: Home, About, Team, Gallery, Contact,
// then Import, Export, Construction, Inbound / Outbound Tours, Real Estate,
// Transport Service, Shop
const MAIN = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
const SERVICE_LINKS = [...DIVISIONS.map((d) => ({ href: d.href, icon: d.icon, label: d.title, short: d.short })), { href: "/shop", icon: "🛒", label: "Shop", short: "Shop" }];

// the separate admin app (denula-international-admin)
const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL ?? "https://denula-international-admin.vercel.app";
// Public "Admin Portal" buttons always open the admin login form
const ADMIN_LOGIN_URL = `${ADMIN_URL.replace(/\/$/, "")}/?signin`;

export type Me = { firstName: string; lastName: string; email: string; role: string; photoUrl: string | null; googleLinked?: boolean };
export const isStaff = (role?: string) => role == "ADMIN" || role == "STAFF" || role == "FINANCE";

export function Avatar({ me, size = 36 }: { me: Pick<Me, "firstName" | "lastName" | "photoUrl">; size?: number }) {
  return me.photoUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={me.photoUrl} alt="" style={{ width: size, height: size }} className="rounded-full object-cover ring-2 ring-gold" />
  ) : (
    <span
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      className="grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue to-navy font-semibold text-white ring-2 ring-gold"
    >
      {me.firstName[0]}
      {me.lastName?.[0]}
    </span>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(false);
  const [me, setMe] = useState<Me | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => setMe(body?.user ?? null))
      .catch(() => setMe(null));
    setOpen(false);
    setProfile(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onClick = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) setProfile(false);
    };
    window.addEventListener("scroll", onScroll);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setMe(null);
    router.push("/");
    router.refresh();
  }

  const isActive = (href: string) => (href == "/" ? pathname == "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 print:hidden">
      <nav
        className={`relative border-b-2 border-gold/80 bg-gradient-to-r from-navy via-[#122a63] to-navy text-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_14px_34px_-14px_rgba(11,27,63,0.85)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[96rem] items-center justify-between gap-3 px-4 py-2.5">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/denula-logo.png" alt="Denula International logo" width={44} height={44} className="h-12 w-12 rounded-xl bg-white p-0.5 shadow-[0_6px_18px_-6px_rgba(212,160,58,0.9)] ring-2 ring-gold/60" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-[0.12em] text-white">DENULA</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">International</span>
          </span>
        </Link>

        {/* one row: Home · About · Team · Gallery · Contact | Import · Export · Construction · Tours · Real Estate · Transport · Shop */}
        <ul className="hidden items-center xl:flex">
          {MAIN.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}>
                {link.label}
              </Link>
            </li>
          ))}
          <li aria-hidden className="mx-2 h-6 w-px bg-white/20" />
          <li>
            <ul className="flex items-center rounded-xl bg-white/[0.07] px-1 ring-1 ring-white/10">
          {SERVICE_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                title={link.label}
                className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}
              >
                {link.short}
              </Link>
            </li>
          ))}
            </ul>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          {me ? (
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setProfile(!profile)}
                aria-expanded={profile}
                className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1 pl-1 pr-3 transition hover:border-gold"
              >
                <Avatar me={me} size={32} />
                <span className="hidden text-sm font-semibold text-white sm:block">{me.firstName}</span>
                <span className="text-xs text-white/60">▾</span>
              </button>
              {profile && (
                <div className="glass slide-in absolute right-0 top-full mt-3 w-64 rounded-2xl p-2">
                  <div className="flex items-center gap-3 border-b border-slate-200 p-3">
                    <Avatar me={me} size={42} />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-navy">{me.firstName} {me.lastName}</p>
                      <p className="truncate text-xs text-slate-500">{me.email}</p>
                      <span className="mt-1 inline-block rounded-full bg-gold-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-deep">
                        {me.role}
                      </span>
                    </div>
                  </div>
                  {isStaff(me.role) && (
                    <a href={ADMIN_URL} className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-blue hover:bg-sky">
                      📊 Admin portal
                    </a>
                  )}
                  <Link href="/account" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-slate-100">
                    👤 My profile
                  </Link>
                  <button onClick={signOut} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-50">
                    ⎋ Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="hidden whitespace-nowrap rounded-xl border border-white/25 px-3 py-1.5 text-[13px] font-semibold text-white transition hover:border-gold hover:text-gold sm:block">
                Sign in
              </Link>
              <Link href="/register" className="hidden whitespace-nowrap rounded-xl bg-white px-3 py-1.5 text-[13px] font-semibold text-navy transition hover:bg-gold sm:block">
                Create account
              </Link>
            </>
          )}
          <a href={ADMIN_LOGIN_URL} className="btn-3d btn-gold hidden whitespace-nowrap !px-3 !py-2 text-[13px] sm:inline-flex" title="Staff and administrator login">
            🔐 Admin
          </a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-xl p-2 text-white hover:bg-white/10 xl:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
        </div>
      </nav>

      {open && (
        <div className="glass slide-in mx-auto mt-2 max-w-7xl rounded-2xl p-3 xl:hidden">
          <a href={ADMIN_LOGIN_URL} className="mb-2 block rounded-xl bg-gold px-3 py-2.5 text-center text-sm font-semibold text-navy">🔐 Admin Portal</a>
          <div className="grid grid-cols-3 gap-1">
            {MAIN.map((link) => (
              <Link key={link.href} href={link.href} className={`rounded-xl px-3 py-2 text-center text-sm font-semibold hover:bg-slate-100 ${isActive(link.href) ? "text-blue" : ""}`}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1 border-t border-slate-200 pt-2">
            {SERVICE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-sky ${isActive(link.href) ? "bg-sky font-semibold text-blue" : ""}`}>
                <span>{link.icon}</span> {link.label}
              </Link>
            ))}
          </div>
          {!me && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link href="/login" className="block rounded-xl bg-slate-100 px-3 py-2.5 text-center text-sm font-semibold">
                Sign in
              </Link>
              <Link href="/register" className="block rounded-xl bg-blue px-3 py-2.5 text-center text-sm font-semibold text-white">
                Create account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
