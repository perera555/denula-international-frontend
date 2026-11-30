"use client";

import Link from "next/link";
import { useRef } from "react";
import type { DivisionInfo } from "@/lib/company";

// Division card as a thick, glossy 3D slab that follows the pointer.
export default function DivisionCard3D({ division, index }: { division: DivisionInfo; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || event.pointerType == "touch") return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${x * 26}deg`);
    el.style.setProperty("--rx", `${-y * 22}deg`);
  }

  function onLeave() {
    ref.current?.style.removeProperty("--rx");
    ref.current?.style.removeProperty("--ry");
  }

  return (
    <Link href={division.href} className="group block py-4" style={{ perspective: "1100px" }}>
      <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="slab">
        {/* depth layers behind the face */}
        <div className={`slab-layer bg-gradient-to-br ${division.grad}`} />
        <div className={`slab-layer bg-gradient-to-br ${division.grad}`} />
        <div className={`slab-layer bg-gradient-to-br ${division.grad}`} />

        <div className={`slab-face bg-gradient-to-br p-7 text-white ${division.grad}`}>
          <div className="flex items-start justify-between">
            <span className="orb grid h-20 w-20 place-items-center rounded-[1.4rem] bg-white/95 text-4xl shadow-[0_25px_35px_-12px_rgba(0,0,0,0.55)]">
              {division.icon}
            </span>
            <span className="lift-1 font-display text-5xl font-bold text-white/25">0{index + 1}</span>
          </div>
          <h3 className="lift-2 mt-7 text-2xl font-semibold leading-tight drop-shadow">{division.title}</h3>
          <p className="lift-1 mt-2 text-sm text-white/85">{division.text}</p>
          <ul className="lift-1 mt-5 flex flex-wrap gap-1.5">
            {division.services.map((s) => (
              <li key={s} className="rounded-full border border-white/30 bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur">
                {s}
              </li>
            ))}
          </ul>
          <p className="lift-2 mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-lg transition group-hover:gap-3">
            Discover <span>→</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
