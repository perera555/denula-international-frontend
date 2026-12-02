import SafeImage from "./SafeImage";
import TiltCard from "./TiltCard";
import { imageUrl } from "@/lib/format";

export type Person = { id: string; name: string; position: string; bio?: string | null; photo?: string | null; email?: string | null; department?: string | null };

// 3D profile card used on the Directors and Team pages
export default function PersonCard({ person, large, address }: { person: Person; large?: boolean; address?: string }) {
  const photo = imageUrl(person.photo, "team/photos");
  const initials = person.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  const initialsBadge = (
    <span className={`grid h-full place-items-center font-display font-bold text-navy ${large ? "text-5xl" : "text-3xl"}`}>{initials}</span>
  );
  return (
    <TiltCard className={`overflow-hidden text-center ${large ? "p-0" : "p-0"}`} max={large ? 8 : 10}>
      <div className={`bg-gradient-to-br from-navy via-blue to-gold ${large ? "h-32" : "h-20"}`} />
      <div className={`pop flex flex-col items-center px-6 pb-8 ${large ? "-mt-20" : "-mt-12"}`}>
        <div
          className={`overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-sky to-gold-soft shadow-[0_24px_40px_-16px_rgba(11,27,63,0.6)] ${
            large ? "h-40 w-40" : "h-24 w-24"
          }`}
        >
          {photo ? (
            <SafeImage src={photo} alt={person.name} className="h-full w-full object-cover object-[center_22%]" fallback={initialsBadge} />
          ) : (
            initialsBadge
          )}
        </div>
        <h3 className={`mt-5 font-semibold text-navy ${large ? "text-2xl" : "text-lg"}`}>{person.name}</h3>
        <p className="mt-1 rounded-full bg-gold-soft px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-gold-deep">{person.position}</p>
        {person.department && <p className="mt-2 text-xs text-slate-500">{person.department}</p>}
        {person.bio && <p className={`mt-4 text-sm leading-relaxed text-slate-600 ${large ? "" : "line-clamp-4"}`}>{person.bio}</p>}
        {(address || person.email || large) && (
          <ul className="mt-5 w-full space-y-2 border-t border-slate-200 pt-5 text-left text-sm">
            {address && (
              <li className="flex gap-3 text-slate-600">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sky">📍</span>
                <span className="pt-1">{address}</span>
              </li>
            )}
            <li className="flex gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gold-soft">✉️</span>
              {person.email ? (
                <a href={`mailto:${person.email}`} className="truncate pt-1 font-semibold text-blue hover:underline">{person.email}</a>
              ) : (
                <a href="/contact" className="pt-1 font-semibold text-blue hover:underline">Contact via our office</a>
              )}
            </li>
          </ul>
        )}
      </div>
    </TiltCard>
  );
}
