"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DIVISIONS } from "@/lib/company";

// Signed-in customers write a review (POST /api/reviews). Staff approve it before it shows.
export default function ReviewForm() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<{ kind: "idle" | "busy" | "done" | "error"; text?: string }>({ kind: "idle" });

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => setSignedIn(r.ok))
      .catch(() => setSignedIn(false));
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus({ kind: "busy" });
    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        division: form.get("division"),
        rating,
        title: String(form.get("title") ?? "").trim() || undefined,
        body: String(form.get("body") ?? "").trim(),
        website: String(form.get("website") ?? "") || undefined,
      }),
    }).catch(() => null);
    const body = await response?.json().catch(() => null);
    if (!response?.ok) {
      setStatus({ kind: "error", text: body?.message ?? "We couldn't send your review." });
      return;
    }
    setStatus({ kind: "done" });
  }

  if (signedIn === null) return <div className="glass h-80 animate-pulse rounded-3xl" />;

  if (!signedIn) {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <p className="text-4xl">⭐</p>
        <h3 className="mt-3 text-xl font-semibold text-navy">Share your experience</h3>
        <p className="mt-2 text-sm text-slate-600">Sign in to write a review of any Denula division.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/login" className="btn-3d whitespace-nowrap !px-4 !py-2 text-sm">Sign in</Link>
          <Link href="/register" className="btn-ghost whitespace-nowrap !px-4 !py-2 text-sm">Create account</Link>
        </div>
      </div>
    );
  }

  if (status.kind == "done") {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <p className="text-5xl">🙏</p>
        <h3 className="mt-3 text-xl font-semibold text-navy">Thank you for your review!</h3>
        <p className="mt-2 text-sm text-slate-600">It will appear here once our team has checked it.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-7">
      <h3 className="text-xl font-semibold text-navy">Write a review</h3>
      <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            aria-label={`${star} star${star == 1 ? "" : "s"}`}
            className={`text-3xl transition hover:scale-125 ${(hover || rating) >= star ? "text-gold" : "text-slate-300"}`}
          >
            ★
          </button>
        ))}
      </div>
      <select name="division" className="field">
        {DIVISIONS.map((d) => (
          <option key={d.division} value={d.division}>{d.title}</option>
        ))}
      </select>
      <input name="title" maxLength={120} placeholder="Title (optional)" className="field" />
      <textarea name="body" required minLength={10} maxLength={3000} rows={4} placeholder="Tell others about your experience…" className="field" />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {status.kind == "error" && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{status.text}</p>}
      <button disabled={status.kind == "busy"} className="btn-3d w-full justify-center disabled:opacity-60">
        {status.kind == "busy" ? "Sending…" : "Submit review"}
      </button>
    </form>
  );
}
