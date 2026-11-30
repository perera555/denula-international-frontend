import Link from "next/link";
import { Suspense } from "react";
import Hero3D from "@/components/Hero3D";
import TiltCard from "@/components/TiltCard";
import { AdBanner, InlineAds } from "@/components/Ads";
import { Grid, ListingCard, Section, SectionTitle, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { imageUrl, price } from "@/lib/format";
import type { Tour } from "@/lib/types";

const DIVISIONS = [
  { href: "/travel", icon: "✈️", title: "Travel & Tours", text: "Holiday packages, hotels, air tickets, insurance and visa help.", tint: "from-sky-100 to-white" },
  { href: "/jobs", icon: "💼", title: "Overseas Jobs", text: "Verified vacancies across the Middle East, Europe and Asia.", tint: "from-indigo-100 to-white" },
  { href: "/gems", icon: "💎", title: "Gems & Jewellery", text: "Certified Ceylon sapphires and handcrafted jewellery.", tint: "from-blue-100 to-white" },
  { href: "/vehicles", icon: "🚙", title: "Vehicles & Parts", text: "New and used vehicles, heavy machinery and genuine spares.", tint: "from-amber-100 to-white" },
  { href: "/events", icon: "🎪", title: "Events & Rentals", text: "Trade shows, exhibitions, and event equipment for hire.", tint: "from-rose-100 to-white" },
  { href: "/shop", icon: "🌍", title: "Import & Export", text: "Global trade, sourcing and shipping — door to door.", tint: "from-emerald-100 to-white" },
];

const STATS = [
  { value: "6", label: "Business divisions" },
  { value: "30+", label: "Countries served" },
  { value: "24/7", label: "AI assistant" },
  { value: "100%", label: "Licensed & insured" },
];

const STEPS = [
  { n: "01", title: "Tell us your plan", text: "Send an enquiry or chat with our assistant — it takes two minutes." },
  { n: "02", title: "Get a clear quotation", text: "A named specialist replies with prices, documents and timelines." },
  { n: "03", title: "Track it online", text: "Follow payments, visas and bookings from your Denula account." },
];

function Cube({ icon }: { icon: string }) {
  return (
    <div className="cube">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i}>{icon}</span>
      ))}
    </div>
  );
}

// small glass cards floating around the 3D globe
function FloatingChip({ className, icon, title, text, delay = "0s" }: { className: string; icon: string; title: string; text: string; delay?: string }) {
  return (
    <div className={`floaty glass absolute z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 md:flex ${className}`} style={{ animationDelay: delay }}>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-xl shadow">{icon}</span>
      <span>
        <span className="block text-sm font-semibold text-navy">{title}</span>
        <span className="block text-xs text-slate-500">{text}</span>
      </span>
    </div>
  );
}

async function FeaturedTours() {
  const { data } = await getList<Tour>("/api/travel/tours?pageSize=3");
  if (data.length == 0) return null;
  return (
    <Section className="mt-28">
      <SectionTitle eyebrow="Featured journeys" title={<>Where will you go <span className="text-gradient">next?</span></>}>
        <Link href="/travel" className="btn-ghost">All tours →</Link>
      </SectionTitle>
      <Grid>
        {data.map((tour) => (
          <ListingCard
            key={tour.id}
            image={imageUrl(tour.images[0])}
            badge={`${tour.durationDays} days`}
            title={tour.title}
            subtitle={tour.country ?? tour.destination}
            body={tour.summary}
            priceText={price(tour.pricingMode, tour.price, tour.currency)}
            href={enquireHref("TRAVEL", `Tour: ${tour.title}`, "TOUR_PACKAGE", tour.id)}
          />
        ))}
      </Grid>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-10 pt-10 md:pt-16">
        <div className="grid-floor" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-gold-deep shadow-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> Sri Lanka to the world
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.04] text-navy md:text-7xl">
              One company.
              <br />
              <span className="text-gradient">Every horizon.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">
              Travel, overseas careers, Ceylon gems, vehicles, events and global trade — handled by one trusted team that
              stays with you from enquiry to arrival.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/travel" className="btn-3d">Explore tours</Link>
              <Link href="/jobs" className="btn-3d btn-gold">Find a job abroad</Link>
            </div>

            {/* quick links bar */}
            <div className="glass mt-10 flex max-w-xl flex-wrap gap-2 rounded-2xl p-2">
              {DIVISIONS.slice(0, 4).map((division) => (
                <Link key={division.href} href={division.href} className="flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-navy transition hover:bg-sky">
                  <span>{division.icon}</span> {division.title.split(" ")[0]}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative h-[440px] md:h-[580px]">
            <div className="absolute inset-12 rounded-full bg-gradient-to-br from-sky to-gold-soft blur-2xl" />
            <Hero3D />
            <FloatingChip className="left-0 top-16" icon="✅" title="Visa approved" text="Dubai · Work visa" />
            <FloatingChip className="bottom-24 left-6" icon="🎫" title="Flight booked" text="CMB → MLE · 2 adults" delay="-2s" />
            <FloatingChip className="right-0 top-1/2" icon="💎" title="4.2 ct Sapphire" text="Certified · Untreated" delay="-4s" />
          </div>
        </div>
      </section>

      {/* ADS SLIDER */}
      <Section className="mt-6">
        <Suspense fallback={<div className="h-[400px] animate-pulse rounded-[2rem] bg-slate-200" />}>
          <AdBanner />
        </Suspense>
      </Section>

      {/* DIVISIONS */}
      <Section className="mt-28">
        <SectionTitle eyebrow="What we do" title={<>Six divisions, <span className="text-gradient">one standard of care</span></>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((division) => (
            <Link key={division.href} href={division.href} className="group">
              <TiltCard className={`h-full bg-gradient-to-br p-7 ${division.tint}`}>
                <div className="pop" style={{ perspective: "400px" }}>
                  <Cube icon={division.icon} />
                </div>
                <h3 className="pop-sm mt-7 text-xl font-semibold text-navy">{division.title}</h3>
                <p className="pop-sm mt-2 text-sm text-slate-600">{division.text}</p>
                <p className="pop-sm mt-5 text-sm font-semibold text-blue transition group-hover:translate-x-1">Discover →</p>
              </TiltCard>
            </Link>
          ))}
        </div>
      </Section>

      <Suspense fallback={null}>
        <FeaturedTours />
      </Suspense>

      {/* SPONSORED */}
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>

      {/* STATS + HOW IT WORKS */}
      <Section className="mt-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy p-10 text-white shadow-[0_50px_90px_-40px_rgba(11,27,63,0.8)] md:p-14" style={{ perspective: "1200px" }}>
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-blue/40 blur-3xl" />
          <div className="absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:[transform:translateZ(30px)_rotateX(8deg)]">
                <p className="font-display text-4xl font-bold text-metal">{stat.value}</p>
                <p className="mt-1 text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
          <h2 className="relative mt-14 text-3xl font-semibold md:text-4xl">How it works</h2>
          <div className="relative mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="rounded-2xl bg-white p-6 text-navy shadow-[0_8px_0_rgba(212,160,58,0.9)]">
                <p className="font-display text-3xl font-bold text-gold-deep">{step.n}</p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="mt-28">
        <TiltCard className="overflow-hidden bg-gradient-to-br from-white via-sky to-gold-soft p-10 md:p-16" max={4}>
          <div className="floaty absolute -right-6 -top-6 h-48 w-48 rotate-45 rounded-[2.5rem] bg-gradient-to-br from-gold to-gold-deep opacity-90 shadow-2xl" />
          <div className="pop relative max-w-2xl">
            <h2 className="text-3xl font-bold text-navy md:text-5xl">Ready to start your next chapter?</h2>
            <p className="mt-4 text-lg text-slate-600">
              Tell us what you need — a holiday, a visa, a career abroad, a rare sapphire — and we&apos;ll reply with a plan.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-3d">Send an enquiry</Link>
              <Link href="/register" className="btn-ghost">Create an account</Link>
            </div>
          </div>
        </TiltCard>
      </Section>
    </>
  );
}
