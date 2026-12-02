import type { Metadata } from "next";
import Link from "next/link";
import DivisionServices from "@/components/DivisionServices";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { COMPANY, divisionBySlug, telLink } from "@/lib/company";

export const metadata: Metadata = { title: "Transport Service" };

const division = divisionBySlug("transport");

const DETAILS: Record<string, string> = {
  "Heavy vehicle & machinery hire": "Hiring and leasing of heavy vehicles and machinery for construction.",
  "Heavy transport": "Transport of heavy vehicles and machines from premises to premises.",
  "24×7 roadside recovery": "Roadside assistance for heavy-duty vehicles and machinery, with a recovery service 24 × 7.",
};

const FLEET = [
  { icon: "🚜", title: "Excavators & loaders", text: "For earthworks, roads and building sites." },
  { icon: "🚛", title: "Low-bed trailers", text: "Moving machines and heavy vehicles safely." },
  { icon: "🏗️", title: "Construction machinery", text: "Rollers, graders and site equipment." },
  { icon: "🧱", title: "Building materials", text: "Supply of all building materials to your site." },
];

export default function TransportPage() {
  return (
    <>
      <PageHeader image="transport" eyebrow="Transport Service" title={<>Heavy work, <span className="text-metal">handled</span></>} intro={division.text}>
        <Link href={enquireHref("VEHICLES", "Heavy vehicle / machinery hire")} className="btn-3d btn-gold">Hire a machine</Link>
        <a href={telLink(COMPANY.phones[0])} className="btn-3d">📞 24×7 recovery: {COMPANY.phones[0]}</a>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Section className="mt-20">
        <SectionTitle eyebrow="What we provide" title="Machinery, transport & materials" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLEET.map((item) => (
            <TiltCard key={item.title} className="p-6">
              <span className="pop text-4xl">{item.icon}</span>
              <h3 className="pop-sm mt-4 font-semibold text-navy">{item.title}</h3>
              <p className="pop-sm mt-1 text-sm text-slate-600">{item.text}</p>
            </TiltCard>
          ))}
        </div>
      </Section>
      <Section className="mt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy p-10 text-white md:p-14">
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-gold/30 blur-3xl" />
          <p className="relative text-xs font-bold uppercase tracking-[0.3em] text-gold">Breakdown? Accident?</p>
          <h2 className="relative mt-3 text-3xl font-semibold md:text-4xl">24 × 7 roadside assistance & recovery</h2>
          <p className="relative mt-3 max-w-2xl text-white/75">For heavy-duty vehicles and machinery, anywhere in Sri Lanka. Call us any time.</p>
          <div className="relative mt-7 flex flex-wrap gap-3">
            {COMPANY.phones.map((phone) => (
              <a key={phone} href={telLink(phone)} className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 font-semibold hover:bg-white/20">
                📞 {phone}
              </a>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
