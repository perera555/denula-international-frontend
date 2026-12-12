import type { Metadata } from "next";
import Link from "next/link";
import { orPending } from "@/lib/company";
import { getCompanyLegal } from "@/lib/legal-live";
import { LEGAL_DOCS, LEGAL_GROUPS, LEGAL_META } from "@/lib/legal";
import { Marked } from "@/components/LegalText";

export const metadata: Metadata = {
  title: "Legal & Compliance",
  description: "Terms, privacy, customer policies, licences and regulatory information of Denula International (Pvt) Ltd.",
  alternates: { canonical: "/legal" },
};

const COMPLIANCE_PAGES = [
  { href: "/legal/licences", title: "Licences, Registrations & Certifications", summary: "Licences and registrations verified by management." },
  { href: "/legal/regulatory-information", title: "Regulatory Information", summary: "The laws and authorities relevant to our services." },
];

export default async function LegalIndexPage() {
  const COMPANY_LEGAL = await getCompanyLegal();
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-10">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-deep">{COMPANY_LEGAL.registeredName}</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy md:text-5xl">Legal &amp; Compliance</h1>
      <p className="mt-3 max-w-3xl text-lg text-slate-600">
        Our terms, customer policies, privacy information and regulatory details. Each document can be printed or saved as a PDF.
      </p>

      <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <dt className="text-xs uppercase tracking-wider text-slate-500">Registered name</dt>
          <dd className="font-semibold text-navy">{COMPANY_LEGAL.registeredName}</dd>
        </div>
        <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <dt className="text-xs uppercase tracking-wider text-slate-500">Company registration number</dt>
          <dd className="font-semibold text-navy"><Marked text={orPending(COMPANY_LEGAL.registrationNumber)} /></dd>
        </div>
        <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <dt className="text-xs uppercase tracking-wider text-slate-500">Country of incorporation</dt>
          <dd className="font-semibold text-navy">{COMPANY_LEGAL.incorporationCountry}</dd>
        </div>
      </dl>

      {LEGAL_META.status == "Draft" && (
        <p role="note" className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Draft documents.</strong> These documents are drafts awaiting approval by management and the company&apos;s legal advisers.
        </p>
      )}

      {LEGAL_GROUPS.map((group) => {
        const docs = group == "Compliance" ? COMPLIANCE_PAGES : LEGAL_DOCS.filter((d) => d.group == group).map((d) => ({ href: `/legal/${d.slug}`, title: d.title, summary: d.summary }));
        return (
          <section key={group} className="mt-12">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-deep">{group}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {docs.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="block h-full rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:ring-gold">
                    <p className="font-display text-lg font-semibold text-navy">{d.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{d.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
