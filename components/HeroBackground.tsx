"use client";

import { useEffect, useState } from "react";

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=75`;

// One picture per division, cross-fading with a slow zoom ("Ken Burns")
const SLIDES = [
  { src: photo("photo-1507525428034-b723cf961d3e"), label: "Travels" },
  { src: photo("photo-1503376780353-7e6692767b70"), label: "Vehicles" },
  { src: photo("photo-1605100804763-247f67b3557e"), label: "Gems & jewellery" },
  { src: photo("photo-1541888946425-d81bb19240f5"), label: "Construction" },
  { src: photo("photo-1600596542815-ffad4c1539a9"), label: "Real estate" },
  { src: photo("photo-1580901368919-7738efb0f87e"), label: "Heavy machinery" },
  { src: photo("photo-1494412574643-ff11b0a5c1c3"), label: "Import" },
];

export default function HeroBackground() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // preload the rest after the first picture is shown
    SLIDES.slice(1).forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${i == index ? "opacity-100" : "opacity-0"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.src}
            alt=""
            className={`h-full w-full object-cover ${i == index ? "ken-burns" : ""}`}
            loading={i == 0 ? "eager" : "lazy"}
            fetchPriority={i == 0 ? "high" : "low"}
          />
        </div>
      ))}
      {/* readability: deep navy on the text side, fading out to the right; soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue/30 blur-3xl" />
      <div className="absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-gold/25 blur-3xl" />

      {/* which division is showing */}
      <div className="absolute bottom-5 right-6 hidden items-center gap-2 md:flex">
        {SLIDES.map((slide, i) => (
          <span
            key={slide.src}
            className={`h-1.5 rounded-full transition-all duration-700 ${i == index ? "w-8 bg-gold" : "w-1.5 bg-white/50"}`}
            title={slide.label}
          />
        ))}
      </div>
    </div>
  );
}
