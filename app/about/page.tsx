import type { Metadata } from "next";
import Link from "next/link";
import OfficeMap from "@/components/OfficeMap";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { COMPANY, DIVISIONS } from "@/lib/company";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        image="about"
        eyebrow="About Denula"
        title={<>Denula International <span className="text-metal">(Pvt) Ltd</span></>}
        intro={COMPANY.about}
      >
        <Link href="/team" className="btn-3d btn-gold">Our team</Link>
        <Link href="/contact" className="btn-3d">Contact us</Link>
      </PageHeader>

      {/* what the company is mainly involved in */}
      <Section>
        <SectionTitle eyebrow="What we do" title="Denula International is mainly involved in" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY.activities.map((activity, i) => (
            <TiltCard key={activity} className="flex gap-4 p-6">
              <span className="pop grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy font-display font-bold text-gold shadow-[0_5px_0_#d4a03a]">
                {String.fromCharCode(97 + i)}
              </span>
              <p className="pop-sm pt-1.5 text-slate-700">{activity}</p>
            </TiltCard>
          ))}
        </div>
      </Section>

      {/* the group: mother company + subsidiaries */}
      <Section className="mt-24">
        <SectionTitle eyebrow="Our group" title="The mother company of many subsidiaries" />
        <div className="relative overflow-hidden rounded-[2rem] bg-navy p-8 text-white md:p-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
          <div className="relative flex flex-col items-center">
            <div className="flex items-center gap-4 rounded-2xl bg-white px-6 py-4 text-navy shadow-[0_8px_0_#d4a03a]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/denula-logo.png" alt="" className="h-12 w-12" />
              <p className="font-display text-lg font-bold md:text-xl">Denula International (Pvt) Ltd</p>
            </div>
            <div className="h-8 w-0.5 bg-gold" />
            <p className="mb-6 text-sm text-white/70">bears the ownership of</p>
            <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY.subsidiaries.map((company) => (
                <div key={company} className="rounded-2xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">
                  <p className="text-2xl">🏢</p>
                  <p className="mt-2 font-semibold">{company}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="mt-24">
        <SectionTitle eyebrow="Our services" title="Explore our services" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((d) => (
            <Link key={d.href} href={d.href} className={`flex gap-4 rounded-2xl bg-gradient-to-br ${d.tint} p-5 shadow-[0_6px_0_rgba(36,87,230,0.18)] transition hover:-translate-y-1`}>
              <span className="text-3xl">{d.icon}</span>
              <span>
                <span className="block font-semibold text-navy">{d.title}</span>
                <span className="block text-sm text-slate-600">{d.services.join(" · ")}</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="mt-20">
        <OfficeMap />
      </Section>
    </>
  );
}
