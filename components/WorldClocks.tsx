"use client";

import { useEffect, useState } from "react";

type CityClock = {
  name: string;
  country: string;
  timeZone: string;
  home?: boolean;
  weather: { temperature: number; icon: string; text: string } | null;
};

// Live world time for each city (ticks every second) with the current weather
export default function WorldClocks({ cities }: { cities: CityClock[] }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
      {cities.map((city) => {
        const time = now?.toLocaleTimeString("en-GB", { timeZone: city.timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" });
        const day = now?.toLocaleDateString("en-GB", { timeZone: city.timeZone, weekday: "short", day: "numeric", month: "short" });
        return (
          <div
            key={city.name}
            className={`rounded-2xl border p-4 transition hover:-translate-y-1 ${
              city.home ? "border-gold bg-gold/15 shadow-[0_6px_0_#a8741a]" : "border-white/10 bg-white/5 shadow-[0_6px_0_rgba(255,255,255,0.08)]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-white">{city.name}</p>
                <p className="text-xs text-white/55">{city.home ? "Head office · " : ""}{city.country}</p>
              </div>
              {city.weather && (
                <p className="text-right" title={city.weather.text}>
                  <span className="text-xl">{city.weather.icon}</span>
                  <span className="block text-sm font-semibold text-white">{city.weather.temperature}°C</span>
                </p>
              )}
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-gold">{time ?? "--:--:--"}</p>
            <p className="text-xs text-white/55">{day ?? " "}{city.weather ? ` · ${city.weather.text}` : ""}</p>
          </div>
        );
      })}
    </div>
  );
}
