import Link from "next/link";
import type { ReactNode } from "react";
import TiltCard from "./TiltCard";

const HEADER_IMAGES: Record<string, string> = {
  tours: "photo-1507525428034-b723cf961d3e", // beach
  import: "photo-1494412574643-ff11b0a5c1c3", // container port
  export: "photo-1605100804763-247f67b3557e", // sapphire ring
  "real-estate": "photo-1600596542815-ffad4c1539a9", // villa
  construction: "photo-1541888946425-d81bb19240f5", // construction site
  transport: "photo-1580901368919-7738efb0f87e", // excavator
  shop: "photo-1590496793929-36417d3117de", // containers from above
  gallery: "photo-1503376780353-7e6692767b70", // car
  appointments: "photo-1506784983877-45594efa4cbe",
  about: "photo-1521737604893-d14cc237f11d",
  contact: "photo-1423666639041-f56000c27a9a",
};

// 3D banner at the top of every inner page: photo panel tilted back in perspective,
// with floating gold shapes in front of it.
export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  image?: keyof typeof HEADER_IMAGES;
  children?: ReactNode;
}) {
  const photo = image ? `https://images.unsplash.com/${HEADER_IMAGES[image]}?auto=format&fit=crop&w=1800&q=70` : null;
  return (
    <section className="px-3 pb-14 pt-6" style={{ perspective: "1800px" }}>
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy shadow-[0_50px_90px_-40px_rgba(11,27,63,0.7)] [transform:rotateX(3deg)]">
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/20" />
        <div className="floaty absolute -right-6 top-10 h-28 w-28 rotate-45 rounded-3xl bg-gradient-to-br from-gold to-gold-deep opacity-90 shadow-2xl md:right-24" />
        <div className="floaty absolute bottom-10 right-40 hidden h-14 w-14 rounded-full bg-gradient-to-br from-white to-sky shadow-2xl [animation-delay:-3s] md:block" />
        <div className="relative px-8 py-16 text-white md:px-14 md:py-20">
          <p className="inline-block rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold-soft">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold-deep">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold text-navy md:text-4xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-7xl px-6 ${className}`}>{children}</section>;
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

export function ListingCard({
  image,
  badge,
  title,
  subtitle,
  body,
  meta,
  priceText,
  href,
}: {
  image?: string | null;
  badge?: string;
  title: string;
  subtitle?: string;
  body?: string;
  meta?: string[];
  priceText?: string;
  href: string;
}) {
  return (
    <TiltCard className="flex flex-col overflow-hidden" max={7}>
      <div className="pop-sm relative m-3 aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-sky via-white to-gold/20">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- images come from many hosts
          <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-110" />
        ) : (
          <div className="grid h-full place-items-center">
            <div className="h-16 w-16 rotate-45 rounded-xl border border-gold/50 bg-gold/10" />
          </div>
        )}
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy shadow backdrop-blur">
            {badge}
          </span>
        )}
      </div>
      <div className="pop flex flex-1 flex-col px-6 pb-6 pt-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-gold-deep">{subtitle}</p>}
        {body && <p className="mt-3 line-clamp-3 text-sm text-slate-600">{body}</p>}
        {meta && meta.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {meta.map((item) => (
              <span key={item} className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                {item}
              </span>
            ))}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          {priceText && <p className="font-display font-semibold text-metal">{priceText}</p>}
          <Link href={href} className="btn-ghost ml-auto !px-4 !py-2 text-sm">
            Enquire →
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}

export function EmptyState({ what, ok }: { what: string; ok: boolean }) {
  return (
    <div className="glass rounded-3xl p-12 text-center">
      <div className="mx-auto mb-6 h-14 w-14 rotate-45 rounded-xl border border-gold/50 bg-gold/10" />
      <p className="font-display text-xl font-semibold">
        {ok ? `No ${what} listed right now` : `We couldn't load ${what} just now`}
      </p>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        Tell us what you are looking for and our team will find it for you.
      </p>
      <Link href="/contact" className="btn-3d mt-6">
        Send an enquiry
      </Link>
    </div>
  );
}

// link to the contact page with the enquiry pre-filled
export function enquireHref(division: string, subject: string, itemType?: string, itemId?: string) {
  const params = new URLSearchParams({ division, subject });
  if (itemType && itemId) {
    params.set("itemType", itemType);
    params.set("itemId", itemId);
  }
  return `/contact?${params.toString()}`;
}
