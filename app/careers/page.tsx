import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Careers",
  description: "Working at Denula International (Pvt) Ltd and its group companies.",
  alternates: { canonical: "/careers" },
};

// No vacancies are published yet. When the company has openings, list them here.
export default function CareersPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-10 pt-10">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-deep">Company</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy md:text-5xl">Careers at Denula</h1>
      <p className="mt-4 text-lg text-slate-600">
        {COMPANY.name} and its group companies work across import, export, construction, real estate, tours and transport.
      </p>
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="font-semibold text-navy">There are no published vacancies at the moment.</p>
        <p className="mt-2 text-sm text-slate-600">
          To ask about future opportunities, email{" "}
          <a href={`mailto:${COMPANY.emails[0]}?subject=Careers`} className="font-semibold text-blue hover:underline">{COMPANY.emails[0]}</a>.
          We use the details you send only to consider you for a role, as described in our{" "}
          <Link href="/legal/privacy-policy" className="font-semibold text-blue hover:underline">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
