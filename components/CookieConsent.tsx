"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LEGAL_META } from "@/lib/legal-meta";

// Cookie consent. The choice is kept in this browser (localStorage) with the
// cookie-policy version and the time it was made; when the policy version
// changes, the banner asks again. Only necessary cookies are used today;
// analytics and marketing stay off unless the visitor allows them.
// Before adding any analytics or marketing script, load it only when
// hasConsent("analytics") / hasConsent("marketing") is true.
export const CONSENT_KEY = "denula.cookieConsent";
export const OPEN_EVENT = "denula:cookie-preferences";

type Consent = { policyVersion: string; necessary: true; analytics: boolean; marketing: boolean; decidedAt: string };

function readConsent(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null") as Consent | null;
    return saved && saved.policyVersion == LEGAL_META.version ? saved : null;
  } catch {
    return null;
  }
}

export function hasConsent(category: "analytics" | "marketing") {
  return typeof window != "undefined" && readConsent()?.[category] === true;
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    if (!saved) setOpen(true);
    else {
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
    }
    const reopen = () => {
      const current = readConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  function save(choice: { analytics: boolean; marketing: boolean }) {
    const consent: Consent = { policyVersion: LEGAL_META.version, necessary: true, ...choice, decidedAt: new Date().toISOString() };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    } catch {
      // storage blocked: the banner will simply ask again next time
    }
    setOpen(false);
    setCustom(false);
  }

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="cookie-title" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl print:hidden">
      <div className="rounded-3xl bg-white p-5 text-sm text-slate-700 shadow-[0_24px_60px_-20px_rgba(11,27,63,0.55)] ring-1 ring-slate-200 md:p-6">
        <p id="cookie-title" className="font-display text-lg font-semibold text-navy">Your cookie choices</p>
        <p className="mt-1.5">
          We use necessary cookies to keep you signed in and remember your settings. We do not use analytics or marketing cookies at the moment;
          if we add them, they will only run with your permission. Read our{" "}
          <Link href="/legal/cookie-policy" className="font-semibold text-blue hover:underline">Cookie Policy</Link>.
        </p>

        {custom && (
          <fieldset className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4">
            <legend className="sr-only">Cookie categories</legend>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked disabled className="mt-0.5 h-4 w-4" />
              <span><strong className="text-navy">Necessary</strong> - sign-in and your settings. Always on.</span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--blue)]" />
              <span><strong className="text-navy">Analytics</strong> - helps us understand how the site is used. Not used at present.</span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--blue)]" />
              <span><strong className="text-navy">Marketing</strong> - personalised adverts. Not used at present.</span>
            </label>
          </fieldset>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => save({ analytics: true, marketing: true })} className="btn-3d !px-4 !py-2 text-sm">
            Accept all
          </button>
          <button type="button" onClick={() => save({ analytics: false, marketing: false })} className="rounded-xl bg-slate-100 px-4 py-2 font-semibold text-navy hover:bg-slate-200">
            Reject optional
          </button>
          {custom ? (
            <button type="button" onClick={() => save({ analytics, marketing })} className="rounded-xl px-4 py-2 font-semibold text-blue ring-1 ring-blue/40 hover:bg-sky">
              Save my choices
            </button>
          ) : (
            <button type="button" onClick={() => setCustom(true)} className="rounded-xl px-4 py-2 font-semibold text-blue hover:bg-sky">
              Customise
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function CookiePreferencesButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookiePreferences} className={className}>
      Cookie preferences
    </button>
  );
}
