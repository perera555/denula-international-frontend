import type { Metadata } from "next";
import Link from "next/link";
import DivisionServices from "@/components/DivisionServices";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { divisionBySlug } from "@/lib/company";

export const metadata: Metadata = { title: "Real Estate" };

const division = divisionBySlug("real-estate");

const DETAILS: Record<string, string> = {
  "Develop estates": "We buy land, survey, clear and develop it into blocks with roads, water and electricity.",
  "Sell estates": "Residential and commercial land with clear deeds, approved plans and easy payment options.",
};

const PROMISES = [
  { icon: "📜", title: "Clear title", text: "Every block checked by our lawyers before it is offered." },
  { icon: "🛣️", title: "Ready to build", text: "Access roads, water and electricity planned in from day one." },
  { icon: "🤝", title: "Easy payments", text: "Instalment plans and help arranging a bank loan." },
];

export default function RealEstatePage() {
  return (
    <>
      <PageHeader image="real-estate" eyebrow={division.title} title={<>Land you can <span className="text-metal">build on</span></>} intro={division.text}>
        <Link href="/appointments?division=REAL_ESTATE&subject=Site%20visit" className="btn-3d btn-gold">Book a site visit</Link>
        <Link href="/contact?division=REAL_ESTATE&subject=Land%20enquiry" className="btn-3d">Enquire about land</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Section className="mt-20">
        <SectionTitle eyebrow="Why buy with Denula" title="Peace of mind with every block" />
        <div className="grid gap-6 md:grid-cols-3">
          {PROMISES.map((item) => (
            <TiltCard key={item.title} className="p-7">
              <span className="pop text-4xl">{item.icon}</span>
              <h3 className="pop-sm mt-4 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="pop-sm mt-1 text-sm text-slate-600">{item.text}</p>
            </TiltCard>
          ))}
        </div>
      </Section>
    </>
  );
}
