import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { REQUIREMENTS } from "@/lib/compliance";

export const metadata: Metadata = {
  title: "Regulatory Information",
  description: "Laws and authorities relevant to the services of Denula International (Pvt) Ltd in Sri Lanka.",
  alternates: { canonical: "/legal/regulatory-information" },
};

export default function RegulatoryInformationPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500 print:hidden">
        <Link href="/" className="hover:text-blue">Home</Link> / <Link href="/legal" className="hover:text-blue">Legal &amp; Compliance</Link> /{" "}
        <span className="text-slate-700">Regulatory information</span>
      </nav>
      <h1 className="font-display text-4xl font-semibold text-navy">Regulatory Information</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        The main Sri Lankan laws and authorities relevant to our services. This list is for information only. It is being reviewed with our legal
        advisers and does not state that any particular licence is held or required; verified licences are listed on the{" "}
        <Link href="/legal/licences" className="font-semibold text-blue hover:underline">Licences &amp; Registrations</Link> page.
      </p>
      <div className="mt-4"><PrintButton /></div>

      <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-slate-200">
        <table className="w-full min-w-[52rem] bg-white text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Area</th>
              <th className="px-4 py-3">Relevant to</th>
              <th className="px-4 py-3">Requirement</th>
              <th className="px-4 py-3">Authority</th>
              <th className="px-4 py-3">Law</th>
              <th className="px-4 py-3">Review status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 align-top">
            {REQUIREMENTS.map((r) => (
              <tr key={r.area + r.appliesTo}>
                <td className="px-4 py-3 font-semibold text-navy">{r.area}</td>
                <td className="px-4 py-3">{r.appliesTo}</td>
                <td className="px-4 py-3">{r.requirement}</td>
                <td className="px-4 py-3">{r.authority}</td>
                <td className="px-4 py-3">{r.law}</td>
                <td className="px-4 py-3 text-amber-700">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
