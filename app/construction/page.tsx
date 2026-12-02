import type { Metadata } from "next";
import Link from "next/link";
import DivisionServices from "@/components/DivisionServices";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { divisionBySlug } from "@/lib/company";

export const metadata: Metadata = { title: "Construction" };

const division = divisionBySlug("construction");

const DETAILS: Record<string, string> = {
  "Building construction": "Planning and construction of any type of property - commercial and non-commercial - and any structural building.",
  "Road construction & maintenance": "Construction and maintenance of roadways in Sri Lanka.",
  "Building materials": "Supply of building materials of high quality.",
  "Engineering services": "Professional engineering services from planning to handover.",
};

const STEPS = [
  { n: "01", title: "Site visit & survey", text: "Our engineers visit, measure and understand your needs." },
  { n: "02", title: "Estimate & plan", text: "A detailed estimate, timeline and drawings for approval." },
  { n: "03", title: "Build & supervise", text: "Our own machinery and crews, with daily site supervision." },
  { n: "04", title: "Handover", text: "Final inspection, completion and after-care." },
];

export default function ConstructionPage() {
  return (
    <>
      <PageHeader
        image="construction"
        eyebrow="Construction"
        title={<>Building <span className="text-metal">Sri Lanka</span></>}
        intro="We are a pioneer company engaged in planning and construction of any type of property, commercial and non-commercial, and in the construction and maintenance of roadways in Sri Lanka."
      >
        <Link href={enquireHref("CONSTRUCTION", "Construction estimate")} className="btn-3d btn-gold">Request an estimate</Link>
        <Link href="/appointments?division=CONSTRUCTION" className="btn-3d">Meet our engineers</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Section className="mt-20">
        <SectionTitle eyebrow="How we work" title="From survey to handover" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <TiltCard key={step.n} className="p-6">
              <p className="pop font-display text-4xl font-bold text-metal">{step.n}</p>
              <h3 className="pop-sm mt-3 font-semibold text-navy">{step.title}</h3>
              <p className="pop-sm mt-1 text-sm text-slate-600">{step.text}</p>
            </TiltCard>
          ))}
        </div>
      </Section>
    </>
  );
}
