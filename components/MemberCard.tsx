import TiltCard from "./TiltCard";

const TIER_COLOURS: Record<string, string> = {
  BLUE: "from-sky-400 via-blue to-indigo-800 text-white",
  BRONZE: "from-amber-300 via-orange-500 to-orange-900 text-white",
  SILVER: "from-slate-100 via-slate-300 to-slate-500 text-navy",
  GOLD: "from-[#ffe2a3] via-gold to-gold-deep text-navy",
  PLATINUM: "from-zinc-100 via-violet-200 to-zinc-500 text-navy",
};

// 3D Denula membership card
export default function MemberCard({
  name,
  tier = "BLUE",
  cardNumber,
  points,
}: {
  name: string;
  tier?: string;
  cardNumber?: string | null;
  points?: number | null;
}) {
  return (
    <TiltCard className="!rounded-[1.6rem] !bg-transparent p-0 !shadow-none" max={16}>
      <div
        className={`pop-sm relative aspect-[1.586] overflow-hidden rounded-[1.6rem] bg-gradient-to-br p-6 shadow-[0_40px_70px_-30px_rgba(11,27,63,0.8)] ${
          TIER_COLOURS[tier] ?? TIER_COLOURS.BLUE
        }`}
      >
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/20" />
        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-display text-lg font-bold tracking-widest">DENULA</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] opacity-80">Member card</p>
            </div>
            <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">{tier}</span>
          </div>
          <div className="pop flex items-center gap-3">
            <span className="h-9 w-12 rounded-md bg-gradient-to-br from-[#ffe9b0] to-[#b8862b] shadow-inner" />
            <div>
              <p className="text-[10px] uppercase opacity-75">Points</p>
              <p className="font-display text-2xl font-bold leading-none">{points != null ? points.toLocaleString() : "0"}</p>
            </div>
          </div>
          <div className="flex items-end justify-between gap-3">
            <p className="font-mono text-sm tracking-widest">{cardNumber ?? "DNM-••••-•••••"}</p>
            <p className="truncate text-sm font-semibold uppercase">{name}</p>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
