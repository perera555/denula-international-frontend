import type { Metadata } from "next";
import Link from "next/link";
import DivisionServices from "@/components/DivisionServices";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { divisionBySlug } from "@/lib/company";

export const metadata: Metadata = { title: "Real Estate" };

const division = divisionBySlug("real-estate");

const DETAILS: Record<string, string> = {
  "Buying properties": "We buy properties - tell us about the land or building you want to sell.",
  Apartments: "We construct and sell comfortable apartments.",
  "Commercial properties": "Commercial properties built and sold to match today's demand in Sri Lanka.",
};

const PROMISES = [
  { icon: "📜", title: "Clear title", text: "Every property checked by our lawyers before it is offered." },
  { icon: "🏗️", title: "Built by us", text: "Apartments and commercial buildings constructed by our own construction team." },
  { icon: "🤝", title: "Easy payments", text: "Instalment plans and help arranging a bank loan." },
];

export default function RealEstatePage() {
  return (
    <>
      <PageHeader
        image="real-estate"
        eyebrow="Real Estate"
        title={<>Homes and <span className="text-metal">investments</span></>}
        intro="With the perception of prevailing demand within Sri Lanka, Denula International is engaged in buying properties, and in building and selling comfortable apartments and commercial properties."
      >
        <Link href={enquireHref("REAL_ESTATE", "Property enquiry")} className="btn-3d btn-gold">Property enquiry</Link>
        <Link href="/appointments?division=REAL_ESTATE&subject=Site%20visit" className="btn-3d">Book a site visit</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Section className="mt-20">
        <SectionTitle eyebrow="Why Denula" title="Peace of mind with every property" />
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
