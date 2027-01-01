"use client";

import { useEffect, useState } from "react";
import PasswordField from "./PasswordField";

// Reasons the backend sends back as /login?error=...
const ERRORS: Record<string, string> = {
  google_not_configured: "Google sign-in is not available right now. Please use your email and password.",
  google_cancelled: "Google sign-in was cancelled.",
  google_failed: "Google sign-in didn't work. Please try again.",
  google_email: "Google has not verified that email address, so we can't sign you in with it.",
  google_staff: "Staff accounts can't use Google here. Please sign in through the Admin Portal.",
  google_other_account: "This Denula account is already linked to a different Google account.",
  account_inactive: "This account is not active. Please contact our office.",
  too_many: "Too many attempts. Please wait 15 minutes and try again.",
};

export const googleError = (code: string | null) => (code ? (ERRORS[code] ?? ERRORS.google_failed) : null);

// A plain link: the browser must really leave the site for Google
export function GoogleButton({ next = "/account" }: { next?: string }) {
  return (
    <a
      href={`/api/auth/google?next=${encodeURIComponent(next)}`}
      className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue hover:bg-slate-50"
    >
      <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      Continue with Google
    </a>
  );
}

type Pending = { email: string; canReplacePassword: boolean };

// First Google sign-in for an email that already has a password account:
// prove it is yours once, then Google alone is enough.
export function GoogleLinkPanel({ onDone }: { onDone: (next: string) => void }) {
  const [pending, setPending] = useState<Pending | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/auth/google/link")
      .then(async (response) => {
        const body = await response.json().catch(() => null);
        if (response.ok) setPending(body.data);
        else setError(body?.message ?? "Please try Google sign-in again.");
      })
      .catch(() => setError("We couldn't connect. Please try again."));
  }, []);

  async function link(json: { password: string } | { replacePassword: true }) {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/google/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(json),
      });
      const body = await response.json().catch(() => null);
      if (response.ok) onDone(body.next);
      else setError(body?.message ?? "Something went wrong. Please try again.");
    } catch {
      setError("We couldn't connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="glass space-y-4 rounded-3xl p-8">
      <h2 className="text-xl font-semibold text-navy">Link your Google account</h2>
      {pending && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            link({ password: String(new FormData(event.currentTarget).get("password") ?? "") });
          }}
          className="space-y-4"
        >
          <p className="text-sm text-slate-600">
            <b className="break-all text-navy">{pending.email}</b> already has a Denula account. Enter its password once to link Google. Next time you won&apos;t need it.
          </p>
          <PasswordField label="Denula password" />
          <button disabled={busy} className="btn-3d w-full justify-center disabled:opacity-60">
            {busy ? "Please wait…" : "Link and sign in"}
          </button>
          {pending.canReplacePassword && (
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <p>Don&apos;t know the password? Google has confirmed this email is yours, so you can continue without it. The old password stops working and other devices are signed out.</p>
              <button type="button" disabled={busy} onClick={() => link({ replacePassword: true })} className="mt-2 font-semibold text-blue hover:underline">
                Continue without the password
              </button>
            </div>
          )}
        </form>
      )}
      {!pending && !error && <div className="h-32 animate-pulse rounded-2xl bg-slate-100" />}
      {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <a href="/login" className="block text-center text-sm font-semibold text-blue hover:underline">Back to sign in</a>
    </div>
  );
}
