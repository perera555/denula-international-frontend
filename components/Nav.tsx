"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DIVISIONS } from "@/lib/company";

const SERVICES = DIVISIONS.map((d) => ({ href: d.href, icon: d.icon, label: d.title, text: d.services.join(" · ") }));

// shown after "Home · About · Services ▾"
const LINKS = [
  { href: "/directors", label: "Directors" },
  { href: "/team", label: "Team" },
  { href: "/appointments", label: "Appointments" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

// the separate admin app (denula-international-admin)
const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL ?? "https://denula-international-admin.vercel.app";

export type Me = { firstName: string; lastName: string; email: string; role: string; photoUrl: string | null };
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
  const [services, setServices] = useState(false);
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
    setServices(false);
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

  const active = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
          scrolled ? "glass border-slate-200" : "border-white/80 bg-white/70 backdrop-blur"
        }`}
      >
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 rotate-45 place-items-center rounded-xl bg-gradient-to-br from-gold to-gold-deep shadow-[0_8px_20px_-6px_rgba(168,116,26,0.8)]">
            <span className="-rotate-45 font-display text-lg font-bold text-white">D</span>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wide text-navy">DENULA</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-deep">International</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          <li>
            <Link
              href="/"
              className={`rounded-xl px-2.5 py-2 text-sm font-medium transition hover:bg-slate-100 ${pathname == "/" ? "text-blue" : "text-slate-700"}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={`rounded-xl px-2.5 py-2 text-sm font-medium transition hover:bg-slate-100 ${active("/about") ? "text-blue" : "text-slate-700"}`}
            >
              About
            </Link>
          </li>
          <li className="relative" onMouseEnter={() => setServices(true)} onMouseLeave={() => setServices(false)}>
            <button
              onClick={() => setServices(!services)}
              aria-expanded={services}
              className={`flex items-center gap-1 rounded-xl px-2.5 py-2 text-sm font-medium transition hover:bg-slate-100 ${
                SERVICES.some((s) => active(s.href)) ? "text-blue" : "text-slate-700"
              }`}
            >
              Services <span className={`text-xs transition ${services ? "rotate-180" : ""}`}>▾</span>
            </button>
            {services && (
              <div className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3">
                <div className="glass slide-in grid grid-cols-2 gap-1 rounded-2xl p-3">
                  {SERVICES.map((service) => (
                    <Link key={service.href} href={service.href} className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-sky">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-xl shadow-[0_6px_14px_-6px_rgba(11,27,63,0.3)] transition group-hover:-translate-y-0.5 group-hover:rotate-6">
                        {service.icon}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-navy">{service.label}</span>
                        <span className="block text-xs text-slate-500">{service.text}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-xl px-2.5 py-2 text-sm font-medium transition hover:bg-slate-100 ${active(link.href) ? "text-blue" : "text-slate-700"}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {me ? (
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setProfile(!profile)}
                aria-expanded={profile}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 shadow-sm transition hover:border-gold"
              >
                <Avatar me={me} size={32} />
                <span className="hidden text-sm font-semibold text-navy sm:block">{me.firstName}</span>
                <span className="text-xs text-slate-400">▾</span>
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
              <Link href="/login" className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-navy hover:bg-slate-100 sm:block">
                Sign in
              </Link>
            </>
          )}
          <a href={ADMIN_URL} className="btn-3d btn-gold hidden !px-4 !py-2 text-sm sm:inline-flex" title="Staff and administrator login">
            🔐 Admin Portal
          </a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-xl p-2 text-navy hover:bg-slate-100 xl:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass slide-in mx-auto mt-2 max-w-7xl rounded-2xl p-3 xl:hidden">
          <div className="grid grid-cols-2 gap-1">
            {SERVICES.map((service) => (
              <Link key={service.href} href={service.href} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-sky">
                <span>{service.icon}</span> {service.label}
              </Link>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1 border-t border-slate-200 pt-2">
            <a href={ADMIN_URL} className="col-span-3 rounded-xl bg-gold px-3 py-2.5 text-center text-sm font-semibold text-navy">🔐 Admin Portal</a>
            <Link href="/" className="rounded-xl px-3 py-2 text-center text-sm font-semibold hover:bg-slate-100">Home</Link>
            <Link href="/about" className="rounded-xl px-3 py-2 text-center text-sm hover:bg-slate-100">About</Link>
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-xl px-3 py-2 text-center text-sm hover:bg-slate-100">
                {link.label}
              </Link>
            ))}
          </div>
          {!me && (
            <Link href="/login" className="mt-2 block rounded-xl bg-slate-100 px-3 py-2.5 text-center text-sm font-semibold">
              Sign in
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
