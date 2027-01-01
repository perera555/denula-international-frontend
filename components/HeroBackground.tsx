"use client";

import { useEffect, useState } from "react";
import FestivalArtwork from "./FestivalArtwork";
import { festivalOn } from "@/lib/festivals";
import { useToday } from "@/lib/use-today";

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=75`;

// The pictures change by themselves every day: one row per day, then it starts again
const DAYS = [
  ["photo-1566296314736-6eaac1ca0cb9", "photo-1503376780353-7e6692767b70", "photo-1541888946425-d81bb19240f5"], // hill-country train, car, construction
  ["photo-1507525428034-b723cf961d3e", "photo-1494412574643-ff11b0a5c1c3", "photo-1600596542815-ffad4c1539a9"], // beach, port, villa
  ["photo-1588598198321-9735fd52455b", "photo-1605100804763-247f67b3557e", "photo-1580901368919-7738efb0f87e"], // Sigiriya, sapphire, excavator
  ["photo-1436491865332-7a61a109cc05", "photo-1512917774080-9991f1c4c750", "photo-1586528116311-ad8dd3c8310d"], // flight, house, warehouse
  ["photo-1514282401047-d79a71a590e8", "photo-1492144534655-ae79c964c9d7", "photo-1504307651254-35680f356dfd"], // Maldives, cars, building site
  ["photo-1580674684081-7617fbf3d745", "photo-1476514525535-07fb3b4ae5f1", "photo-1486406146926-c627a92ad1ab"], // Dubai, lake, towers
  ["photo-1546708973-b339540b5162", "photo-1469854523086-cc02fe5d8800", "photo-1506744038136-46273834b3fb"], // palm pool, road trip, valley
];

const picturesFor = (day: string) => DAYS[Math.floor(Date.parse(day) / 86_400_000) % DAYS.length].map(photo);

// The day's three pictures, cross-fading with a slow zoom ("Ken Burns")
function Slides({ pictures }: { pictures: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % pictures.length), 6000);
    return () => clearInterval(timer);
  }, [pictures.length]);

  return (
    <>
      {pictures.map((src, i) => (
        <div key={src} className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${i == index ? "opacity-100" : "opacity-0"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className={`h-full w-full object-cover ${i == index ? "ken-burns" : ""}`} fetchPriority={i == 0 ? "high" : "low"} />
        </div>
      ))}
      <div className="absolute bottom-5 right-6 z-10 hidden items-center gap-2 md:flex">
        {pictures.map((src, i) => (
          <span key={src} className={`h-1.5 rounded-full transition-all duration-700 ${i == index ? "w-8 bg-gold" : "w-1.5 bg-white/50"}`} />
        ))}
      </div>
    </>
  );
}

// Festival days show their own artwork; every other day shows that day's pictures
export default function HeroBackground() {
  const day = useToday();
  const festival = day && festivalOn(day);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {festival ? <FestivalArtwork art={festival.art} /> : day && <Slides key={day} pictures={picturesFor(day)} />}
      {/* readability: deep navy on the text side, fading out to the right; soft vignette */}
      <div className={`absolute inset-0 bg-gradient-to-r from-navy to-navy/20 ${festival ? "via-navy/50 lg:to-transparent" : "via-navy/80"}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue/30 blur-3xl" />
      <div className="absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-gold/25 blur-3xl" />
    </div>
  );
}
