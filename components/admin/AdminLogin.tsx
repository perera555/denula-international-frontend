"use client";

import { useState } from "react";
import { api } from "./api";

export default function AdminLogin({ onSignedIn }: { onSignedIn: () => void }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    try {
      await api("/api/auth/login", {
        method: "POST",
        json: {
          email: String(form.get("email") ?? "").trim(),
          password: String(form.get("password") ?? ""),
          remember: form.get("remember") == "on",
        },
      });
      onSignedIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] shadow-[0_50px_90px_-40px_rgba(11,27,63,0.6)] md:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-navy p-12 text-white md:block" style={{ perspective: "800px" }}>
        <div className="absolute -left-10 top-10 h-56 w-56 rounded-full bg-blue/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-gold/30 blur-3xl" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Denula staff portal</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight">Manage enquiries, ads &amp; your profile</h1>
          <p className="mt-4 text-white/70">Sign in with your administrator or staff account.</p>
        </div>
        <div className="relative mt-12 space-y-4">
          {[
            ["📊", "Live dashboard", "Open enquiries, orders and appointments"],
            ["📣", "Ads & banners", "Publish offers on the website"],
            ["👤", "Your profile", "Photo and password"],
          ].map(([icon, title, text], i) => (
            <div key={title} className="floaty flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur" style={{ animationDelay: `${-i * 2}s` }}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-xl">{icon}</span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-xs text-white/60">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={submit} className="space-y-5 bg-white p-10 md:p-12">
        <div className="mx-auto grid h-14 w-14 rotate-45 place-items-center rounded-2xl bg-gradient-to-br from-gold to-gold-deep shadow-lg md:mx-0">
          <span className="-rotate-45 text-2xl">🔐</span>
        </div>
        <div>
          <h2 className="text-3xl font-semibold text-navy">Admin sign in</h2>
          <p className="mt-1 text-sm text-slate-500">Staff and administrators only.</p>
        </div>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
          <input name="email" type="email" required autoComplete="username" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span>
          <input name="password" type="password" required autoComplete="current-password" className="field" />
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" name="remember" className="accent-[var(--blue)]" /> Keep me signed in for 30 days
        </label>
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="btn-3d w-full justify-center disabled:opacity-60">
          {busy ? "Signing in…" : "Sign in to dashboard"}
        </button>
      </form>
    </div>
  );
}
