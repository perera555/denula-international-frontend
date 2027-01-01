"use client";

import { festivalOn } from "@/lib/festivals";
import { useToday } from "@/lib/use-today";

// Today's wish in English, Sinhala and Tamil. Shows nothing on ordinary days.
export default function FestivalGreeting() {
  const day = useToday();
  const festival = day && festivalOn(day);
  if (!festival) return null;
  return (
    <div className="slide-in mb-6 max-w-xl rounded-2xl border border-gold/60 bg-navy/60 p-5 backdrop-blur-md">
      <p className="font-display text-2xl font-bold text-gold-soft md:text-3xl">{festival.title}</p>
      <p lang="si" className="mt-2 text-lg leading-relaxed">{festival.sinhala}</p>
      <p lang="ta" className="text-base leading-relaxed">{festival.tamil}</p>
      <p className="mt-2 text-sm text-white/80">{festival.message}</p>
    </div>
  );
}
