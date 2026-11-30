import Link from "next/link";
import TiltCard from "./TiltCard";
import type { DivisionInfo } from "@/lib/company";

const ICONS = ["①", "②", "③", "④"];

// The division's services from the company structure, as a row of 3D steps,
// each with "Enquire" and "Book a meeting" links pre-filled for that service.
export default function DivisionServices({ division, details }: { division: DivisionInfo; details: Record<string, string> }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${division.services.length == 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {division.services.map((service, i) => {
        const q = new URLSearchParams({ division: division.division, subject: service }).toString();
        return (
          <TiltCard key={service} className={`flex flex-col bg-gradient-to-br p-6 ${division.tint}`}>
            <span className="pop grid h-12 w-12 place-items-center rounded-2xl bg-white font-display text-xl font-bold text-gold-deep shadow-[0_8px_0_rgba(212,160,58,0.35)]">
              {ICONS[i] ?? i + 1}
            </span>
            <h3 className="pop-sm mt-5 text-lg font-semibold text-navy">{service}</h3>
            <p className="pop-sm mt-2 flex-1 text-sm text-slate-600">{details[service]}</p>
            <div className="pop-sm mt-5 flex flex-wrap gap-3 text-sm font-semibold">
              <Link href={`/contact?${q}`} className="text-blue hover:underline">Enquire →</Link>
              <Link href={`/appointments?${q}`} className="text-gold-deep hover:underline">Book a meeting</Link>
            </div>
          </TiltCard>
        );
      })}
    </div>
  );
}
