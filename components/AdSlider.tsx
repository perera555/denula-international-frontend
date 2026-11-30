"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SlideAd } from "@/lib/ad-defaults";

// Rotating promotional banners, shown as a 3D stack of cards
export default function AdSlider({ slides }: { slides: SlideAd[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (slides.length == 0) return null;
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <div
      className="relative"
      style={{ perspective: "1600px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* stacked cards behind give the 3D depth */}
      <div className="absolute inset-x-10 -bottom-4 h-full rounded-[2rem] bg-blue/15 [transform:translateZ(-80px)]" />
      <div className="absolute inset-x-5 -bottom-2 h-full rounded-[2rem] bg-gold/25 [transform:translateZ(-40px)]" />

      <div className="relative h-[340px] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(11,27,63,0.55)] md:h-[400px]">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-all duration-700 ${i == index ? "opacity-100" : "pointer-events-none opacity-0"}`}
            style={{ transform: i == index ? "none" : "scale(1.06) rotateY(-6deg)" }}
            aria-hidden={i != index}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/55 to-transparent" />
            {i == index && (
              <div className="slide-in absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center p-8 text-white md:p-14">
                <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-widest text-navy">{slide.badge}</span>
                <h3 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{slide.title}</h3>
                <p className="mt-3 text-white/85 md:text-lg">{slide.subtitle}</p>
                <Link href={slide.link} className="btn-3d btn-gold mt-7 w-fit">
                  {slide.cta} →
                </Link>
              </div>
            )}
          </div>
        ))}

        <div className="absolute bottom-5 right-6 flex items-center gap-3">
          <button onClick={() => go(-1)} aria-label="Previous offer" className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy shadow hover:bg-white">‹</button>
          <div className="flex gap-1.5">
            {slides.map((slide, i) => (
              <button
                key={slide.title}
                onClick={() => setIndex(i)}
                aria-label={`Show offer ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i == index ? "w-7 bg-gold" : "w-2 bg-white/70"}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next offer" className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy shadow hover:bg-white">›</button>
        </div>
      </div>
    </div>
  );
}
