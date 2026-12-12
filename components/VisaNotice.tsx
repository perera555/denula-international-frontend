import Link from "next/link";

// Short visa disclaimer, shown wherever visa help is advertised.
export default function VisaNotice({ className = "" }: { className?: string }) {
  return (
    <aside role="note" aria-label="Visa disclaimer" className={`rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm text-slate-700 ${className}`}>
      <strong className="text-navy">About visas:</strong> Denula International is not a government or immigration authority. Visas are decided only
      by the government of the country concerned and cannot be guaranteed; processing times are estimates and requirements can change. Government
      and third-party fees are separate from our service fee. Our help is document and booking assistance, not legal immigration advice.{" "}
      <Link href="/legal/visa-disclaimer" className="font-semibold text-blue hover:underline">Read the full Visa &amp; Immigration Disclaimer</Link>.
    </aside>
  );
}
