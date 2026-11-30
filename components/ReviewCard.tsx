import TiltCard from "./TiltCard";
import { DIVISIONS } from "@/lib/company";
import { date } from "@/lib/format";
import type { Review } from "@/lib/reviews";

const divisionName = (value: string) => DIVISIONS.find((d) => d.division == value)?.short ?? value;

export default function ReviewCard({ review, clamp }: { review: Review; clamp?: boolean }) {
  return (
    <TiltCard className="flex flex-col p-6" max={7}>
      <div className="pop-sm flex items-center justify-between gap-2">
        <span className="text-lg tracking-tight text-gold">
          {"★".repeat(review.rating)}
          <span className="text-slate-300">{"★".repeat(5 - review.rating)}</span>
        </span>
        <span className="flex gap-1">
          {review.sample && <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-amber-800">Sample</span>}
          <span className="rounded-full bg-sky px-2.5 py-0.5 text-[11px] font-semibold text-blue">{divisionName(review.division)}</span>
        </span>
      </div>
      {review.title && <h3 className="pop mt-3 font-semibold text-navy">{review.title}</h3>}
      <p className={`pop-sm mt-2 flex-1 text-sm leading-relaxed text-slate-600 ${clamp ? "line-clamp-5" : ""}`}>“{review.body}”</p>
      <div className="pop-sm mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue to-navy text-sm font-semibold text-white">
          {review.author[0]}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-navy">{review.author}</p>
          <p className="text-xs text-slate-500">{review.sample ? "Example only" : [review.country, date(review.createdAt)].filter(Boolean).join(" · ")}</p>
        </div>
      </div>
    </TiltCard>
  );
}
