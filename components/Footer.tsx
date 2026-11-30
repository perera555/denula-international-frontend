import Link from "next/link";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { href: "/travel", label: "Tours & hotels" },
      { href: "/jobs", label: "Overseas jobs" },
      { href: "/gems", label: "Gems & jewellery" },
      { href: "/vehicles", label: "Vehicles & parts" },
      { href: "/events", label: "Events & rentals" },
      { href: "/shop", label: "Shop & trade" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About & team" },
      { href: "/stories", label: "Success stories" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/register", label: "Create account" },
      { href: "/account", label: "My bookings" },
      { href: "/admin", label: "Staff / admin login" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden bg-navy text-white">
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue/30 blur-3xl" />
      <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 rotate-45 place-items-center rounded-xl bg-gradient-to-br from-gold to-gold-deep">
              <span className="-rotate-45 font-display text-lg font-bold">D</span>
            </span>
            <p className="font-display text-2xl font-semibold">
              Denula <span className="text-metal">International</span>
            </p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            Travel, overseas jobs, gems &amp; jewellery, vehicles, events and global trade — one trusted Sri Lankan company,
            many worlds.
          </p>
          <Link href="/contact" className="btn-3d btn-gold mt-6">Talk to our team</Link>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">{column.title}</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-gold">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="relative border-t border-white/10 py-6 text-center text-xs text-white/45">
        © Denula International (Pvt) Ltd. All rights reserved.
      </p>
    </footer>
  );
}
