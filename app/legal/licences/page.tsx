import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { Marked } from "@/components/LegalText";
import { orPending } from "@/lib/company";
import { getCompanyLegal, getLicences } from "@/lib/legal-live";

export const metadata: Metadata = {
  title: "Licences, Registrations & Certifications",
  description: "Licences and registrations of Denula International (Pvt) Ltd, shown only after verification.",
  alternates: { canonical: "/legal/licences" },
};

export default async function LicencesPage() {
  const [COMPANY_LEGAL, LICENCES] = await Promise.all([getCompanyLegal(), getLicences()]);
  return (
    <div className="mx-auto max-w-5xl px-5 pb-10 pt-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500 print:hidden">
        <Link href="/" className="hover:text-blue">Home</Link> / <Link href="/legal" className="hover:text-blue">Legal &amp; Compliance</Link> /{" "}
        <span className="text-slate-700">Licences</span>
      </nav>
      <h1 className="font-display text-4xl font-semibold text-navy">Licences, Registrations &amp; Certifications</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        We show a licence or registration here only after management has checked it against the original certificate. Ask us for a copy of any
        document listed.
      </p>
      <div className="mt-4"><PrintButton /></div>

      <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <dt className="text-xs uppercase tracking-wider text-slate-500">Company registration number</dt>
          <dd className="font-semibold text-navy"><Marked text={orPending(COMPANY_LEGAL.registrationNumber)} /></dd>
        </div>
        <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <dt className="text-xs uppercase tracking-wider text-slate-500">Taxpayer Identification Number</dt>
          <dd className="font-semibold text-navy"><Marked text={orPending(COMPANY_LEGAL.taxIdentificationNumber)} /></dd>
        </div>
      </dl>

      {LICENCES.length == 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          <p className="font-semibold text-navy">Licence records are being verified.</p>
          <p className="mt-1 text-sm">Verified licences and registrations will be listed here. Please contact us if you need confirmation of a registration.</p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-slate-200">
          <table className="w-full min-w-[46rem] bg-white text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Licence</th>
                <th className="px-4 py-3">Issuing authority</th>
                <th className="px-4 py-3">Number</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Issued</th>
                <th className="px-4 py-3">Expires</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {LICENCES.map((l) => (
                <tr key={`${l.name}-${l.number}`}>
                  <td className="px-4 py-3 font-semibold text-navy">{l.name}</td>
                  <td className="px-4 py-3">{l.authority}</td>
                  <td className="px-4 py-3">{l.number}</td>
                  <td className="px-4 py-3">{l.country}</td>
                  <td className="px-4 py-3">{l.issued ?? "-"}</td>
                  <td className="px-4 py-3">{l.expires ?? "No expiry"}</td>
                  <td className="px-4 py-3 text-emerald-700">Verified {l.verifiedOn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
