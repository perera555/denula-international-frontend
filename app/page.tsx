import Link from "next/link";
import { Suspense } from "react";
import Hero3D from "@/components/Hero3D";
import HeroBackground from "@/components/HeroBackground";
import FestivalGreeting from "@/components/FestivalGreeting";
import DivisionCard3D from "@/components/DivisionCard3D";
import PhotoMarquee from "@/components/PhotoMarquee";
import ReviewsSection from "@/components/ReviewsSection";
import TiltCard from "@/components/TiltCard";
import WorldMap from "@/components/WorldMap";
import { AdBanner, InlineAds } from "@/components/Ads";
import { Section, SectionTitle } from "@/components/ui";
import { DIVISIONS } from "@/lib/company";

const STEPS = [
  { n: "01", title: "Tell us what you need", text: "Send an enquiry, chat with our assistant, or book an appointment." },
  { n: "02", title: "Get a clear quotation", text: "The right division replies with prices, documents and timelines." },
  { n: "03", title: "Track it online", text: "Follow quotations, payments and appointments from your account." },
];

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

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="px-3 pt-4">
        <div className="relative mx-auto max-w-[96rem] overflow-hidden rounded-[2.25rem] bg-navy shadow-[0_60px_120px_-50px_rgba(11,27,63,0.9)]">
          <HeroBackground />
          <div className="relative mx-auto grid min-h-[640px] max-w-7xl items-center gap-6 px-6 py-14 md:px-10 lg:min-h-[720px] lg:grid-cols-[1.1fr_1fr]">
            <div className="relative z-10 text-white">
              <FestivalGreeting />
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-gold-soft backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> Kaduwela · Sri Lanka · Worldwide
              </p>
              <h1 className="mt-6 text-5xl font-bold leading-[1.02] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] md:text-7xl xl:text-8xl">
                Denula
                <br />
                <span className="bg-gradient-to-r from-[#ffe2a3] via-gold to-[#f472b6] bg-clip-text text-transparent">International</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
                Vehicles &amp; spare parts, gems, construction of buildings &amp; roads, real estate, heavy vehicle hire &amp;
                transport, and inbound &amp; outbound tours - one trusted group of companies.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/appointments" className="btn-3d btn-gold !px-6 !py-3.5 text-base">Book an appointment</Link>
                <Link href="/contact" className="btn-3d !px-6 !py-3.5 text-base">Send an enquiry</Link>
              </div>

              {/* quick links to every division */}
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-1 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-xl">
                {DIVISIONS.map((d) => (
                  <Link key={d.href} href={d.href} className="flex items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-sm font-medium text-white transition hover:bg-white/20">
                    <span>{d.icon}</span> {d.short}
                  </Link>
                ))}
              </div>

              {/* trust stats */}
              <dl className="mt-8 flex max-w-xl flex-wrap gap-x-8 gap-y-3 text-white">
                {[
                  ["6", "Services"],
                  ["4", "Group companies"],
                  ["Mon–Sat", "9 am – 5 pm"],
                  ["24/7", "Online assistant"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="font-display text-2xl font-bold text-gold">{value}</dt>
                    <dd className="text-xs uppercase tracking-wider text-white/60">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative h-[420px] md:h-[560px]">
              <div className="absolute inset-16 rounded-full bg-blue/30 blur-3xl" />
              <Hero3D />
              <FloatingChip className="left-0 top-16" icon="🚜" title="Heavy machines" text="Excavators · loaders" />
              <FloatingChip className="bottom-24 left-6" icon="✈️" title="Tours" text="Inbound · Outbound" delay="-2s" />
              <FloatingChip className="right-0 top-1/2" icon="💎" title="Gem export" text="Worldwide network" delay="-4s" />
            </div>
          </div>
        </div>
      </section>

      {/* ADS SLIDER */}
      <Section className="mt-6">
        <Suspense fallback={<div className="h-[400px] animate-pulse rounded-[2rem] bg-slate-200" />}>
          <AdBanner />
        </Suspense>
      </Section>

      {/* DIVISIONS (footer "Our services" links here) */}
      <div id="services" className="scroll-mt-28" aria-hidden />
      <Section className="mt-28">
        <SectionTitle eyebrow="What we do" title={<>Six services, <span className="text-gradient">one trusted group</span></>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((d, i) => (
            <DivisionCard3D key={d.href} division={d} index={i} />
          ))}
        </div>
      </Section>

      {/* MOVING PHOTOS - customers and staff */}
      <Suspense fallback={<div className="mt-28 h-[600px] animate-pulse bg-slate-200/40" />}>
        <PhotoMarquee />
      </Suspense>

      {/* CUSTOMER REVIEWS (moving) */}
      <Suspense fallback={<div className="mx-auto mt-28 h-80 max-w-7xl animate-pulse rounded-3xl bg-slate-200/60" />}>
        <ReviewsSection />
      </Suspense>

      {/* WORLD MAP + WORLD TIME + WEATHER */}
      <Section className="mt-28">
        <SectionTitle eyebrow="Around the world" title={<>From Kaduwela <span className="text-gradient">to the world</span></>} />
        <Suspense fallback={<div className="h-[640px] animate-pulse rounded-[2rem] bg-navy/80" />}>
          <WorldMap />
        </Suspense>
      </Section>

      {/* SPONSORED */}
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>

      {/* HOW IT WORKS */}
      <Section className="mt-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy p-10 text-white shadow-[0_50px_90px_-40px_rgba(11,27,63,0.8)] md:p-14">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-blue/40 blur-3xl" />
          <div className="absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
          <h2 className="relative text-3xl font-semibold md:text-4xl">How it works</h2>
          <div className="relative mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="rounded-2xl bg-white p-6 text-navy shadow-[0_8px_0_rgba(212,160,58,0.9)] transition hover:-translate-y-1">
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
            <h2 className="text-3xl font-bold text-navy md:text-5xl">Get your free Denula member card</h2>
            <p className="mt-4 text-lg text-slate-600">
              Sign up to earn points, follow your enquiries and appointments, and get member offers from every division.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/register" className="btn-3d">Create an account</Link>
              <Link href="/appointments" className="btn-ghost">Book an appointment</Link>
            </div>
          </div>
        </TiltCard>
      </Section>
    </>
  );
}
