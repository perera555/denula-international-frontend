import type { Metadata } from "next";
import Link from "next/link";
import OfficeMap from "@/components/OfficeMap";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { COMPANY, DIVISIONS } from "@/lib/company";

export const metadata: Metadata = { title: "About Us" };

const VALUES = [
  { title: "Trust", text: "Licensed, transparent and accountable — every quotation in writing, every promise kept." },
  { title: "Reach", text: "From Kaduwela to the world: partners in Asia, the Middle East, Africa and Europe." },
  { title: "Care", text: "One team follows your request from the first enquiry to the final handover." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        image="about"
        eyebrow="About Denula"
        title={<>{COMPANY.name.replace(" (Pvt) Ltd", "")} <span className="text-metal">(Pvt) Ltd</span></>}
        intro="A Sri Lankan company with six divisions under one roof — vehicles & heavy machinery, gems & jewellery, travels, real estate, road & building construction, and import."
      >
        <Link href="/directors" className="btn-3d btn-gold">Our directors</Link>
        <Link href="/team" className="btn-3d">Our team</Link>
      </PageHeader>

      <Section>
        <div className="grid gap-7 md:grid-cols-3">
          {VALUES.map((value, i) => (
            <TiltCard key={value.title} className="p-8">
              <p className="pop font-display text-5xl font-semibold text-metal">0{i + 1}</p>
              <h3 className="pop-sm mt-4 text-xl font-semibold text-navy">{value.title}</h3>
              <p className="pop-sm mt-2 text-slate-600">{value.text}</p>
            </TiltCard>
          ))}
        </div>
      </Section>

      <Section className="mt-20">
        <SectionTitle eyebrow="Our divisions" title="What we do" />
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
