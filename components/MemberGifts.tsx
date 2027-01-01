"use client";

import { useState } from "react";
import { date } from "@/lib/format";

export type Gift = {
  level: number;
  status: "LOCKED" | "AVAILABLE" | "REQUESTED" | "GIVEN";
  pointsNeeded: number;
  gift: string | null;
  givenAt: string | null;
};

// Apply for a gift card at 7,500 / 10,000 / 20,000 points (My account, under the card)
export default function MemberGifts({ gifts, lifetimePoints, rupeesPerPoint, onChanged }: { gifts: Gift[]; lifetimePoints: number; rupeesPerPoint: number; onChanged: () => void }) {
  const [busy, setBusy] = useState<number | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function ask(level: number) {
    setBusy(level);
    setMessage(null);
    try {
      const response = await fetch("/api/me/membership/gifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level }),
      });
      const body = await response.json().catch(() => null);
      setMessage({ ok: response.ok, text: body?.message ?? "Something went wrong. Please try again." });
      if (response.ok) onChanged();
    } catch {
      setMessage({ ok: false, text: "We couldn't connect. Please try again." });
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="glass mt-6 rounded-3xl p-6">
      <h2 className="text-lg font-semibold text-navy">🎁 Gift cards</h2>
      <p className="mt-1 text-sm text-slate-600">
        Every Rs. {rupeesPerPoint} you spend with Denula earns 1 point: air tickets, tours, the online shop and every other service. Points are added when your payment is confirmed.
      </p>
      <ul className="mt-4 space-y-4">
        {gifts.map((g) => (
          <li key={g.level}>
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-navy">{g.level.toLocaleString("en")} points gift card</p>
              {g.status == "AVAILABLE" ? (
                <button disabled={busy != null} onClick={() => ask(g.level)} className="rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-navy shadow-[0_3px_0_#7a5212] disabled:opacity-50">
                  {busy == g.level ? "Sending…" : "Apply for gift card"}
                </button>
              ) : (
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${g.status == "GIVEN" ? "bg-emerald-100 text-emerald-800" : g.status == "REQUESTED" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                  {g.status == "GIVEN" ? "✓ Received" : g.status == "REQUESTED" ? "Ready to collect" : "🔒 Locked"}
                </span>
              )}
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden>
              <div className="h-full rounded-full bg-gold" style={{ width: `${Math.min(100, (lifetimePoints / g.level) * 100)}%` }} />
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {g.status == "GIVEN"
                ? [g.gift, date(g.givenAt)].filter(Boolean).join(" · ")
                : g.status == "REQUESTED"
                  ? "Show your member card at our office to collect it."
                  : g.status == "AVAILABLE"
                    ? "You've reached this level! Apply now."
                    : `${g.pointsNeeded.toLocaleString("en")} more points to go`}
            </p>
          </li>
        ))}
      </ul>
      {message && <p role="status" className={`mt-4 rounded-xl px-3 py-2 text-sm ${message.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{message.text}</p>}
    </section>
  );
}
