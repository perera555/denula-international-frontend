"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { GoogleButton, GoogleLinkPanel, googleError } from "./GoogleSignIn";
import PasswordField from "./PasswordField";

const SAVED_EMAIL = "denula.savedEmail";

// Sign in (POST /api/auth/login) and sign up (POST /api/auth/register, then sign in).
// The backend sets an httpOnly cookie; it lands on this domain through the /api proxy.
// Passwords are never stored by the page - the browser's own password manager can
// save them (the fields use the standard autocomplete names).
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const params = useSearchParams();
  // where to go afterwards, e.g. back to the booking page (this site only)
  const wanted = params.get("next");
  const next = wanted && /^\/(?![/\\])[^\\\s]*$/.test(wanted) ? wanted : null;
  const keepNext = next ? `?next=${encodeURIComponent(next)}` : "";
  const [error, setError] = useState<string | null>(googleError(params.get("error")));
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [rememberEmail, setRememberEmail] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(SAVED_EMAIL);
    if (saved && mode == "login") setEmail(saved);
  }, [mode]);

  async function post(path: string, body: unknown) {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(result?.message ?? "Something went wrong. Please try again.");
    }
    return result;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const password = String(form.get("password") ?? "");
    setBusy(true);
    setError(null);
    try {
      if (mode == "register") {
        // the backend also issues the free Denula member card here
        await post("/api/auth/register", {
          firstName: value("firstName"),
          lastName: value("lastName"),
          email: email.trim(),
          phone: value("phone") || undefined,
          password,
        });
      }
      await post("/api/auth/login", { email: email.trim(), password, remember: form.get("remember") == "on" });
      if (rememberEmail) localStorage.setItem(SAVED_EMAIL, email.trim());
      else localStorage.removeItem(SAVED_EMAIL);
      router.push(next ?? (mode == "register" ? "/account?welcome=1" : "/account"));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  if (mode == "login" && params.get("link") == "google") {
    return (
      <GoogleLinkPanel
        onDone={(to) => {
          router.push(to);
          router.refresh();
        }}
      />
    );
  }

  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-8">
      {mode == "register" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/denula-logo.png" alt="Denula International logo" width={80} height={80} className="mx-auto h-20 w-20 rounded-2xl bg-white p-1 shadow-[0_16px_40px_-15px_rgba(212,160,58,0.8)] ring-2 ring-gold/70" />
      )}
      <GoogleButton next={next ?? (mode == "register" ? "/account?welcome=1" : "/account")} />
      {mode == "register" && (
        <p className="text-center text-xs text-slate-500">
          By continuing with Google you agree to our{" "}
          <Link href="/legal/terms-and-conditions" target="_blank" className="font-semibold text-blue hover:underline">Terms</Link>,{" "}
          <Link href="/legal/account-terms" target="_blank" className="font-semibold text-blue hover:underline">Account Terms</Link> and{" "}
          <Link href="/legal/privacy-policy" target="_blank" className="font-semibold text-blue hover:underline">Privacy Policy</Link>.
        </p>
      )}
      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="h-px flex-1 bg-slate-200" /> or use your email <span className="h-px flex-1 bg-slate-200" />
      </div>
      {mode == "register" && (
        <div className="grid grid-cols-2 gap-4">
          <label>
            <span className="mb-1.5 block text-sm font-medium text-slate-700">First name</span>
            <input name="firstName" required maxLength={50} autoComplete="given-name" className="field" />
          </label>
          <label>
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Last name</span>
            <input name="lastName" required maxLength={50} autoComplete="family-name" className="field" />
          </label>
        </div>
      )}
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Email (username)</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field"
        />
      </label>
      {mode == "register" && (
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Phone (optional)</span>
          <input name="phone" maxLength={20} autoComplete="tel" className="field" />
        </label>
      )}
      <PasswordField
        autoComplete={mode == "register" ? "new-password" : "current-password"}
        minLength={mode == "register" ? 8 : undefined}
        label={mode == "register" ? "Password (at least 8 characters)" : "Password"}
      />
      <div className="space-y-2 text-sm text-slate-600">
        {mode == "register" && (
          <label className="flex items-start gap-2">
            <input type="checkbox" name="acceptTerms" required className="mt-0.5 h-4 w-4 accent-[var(--blue)]" />
            <span>
              I agree to the{" "}
              <Link href="/legal/terms-and-conditions" target="_blank" className="font-semibold text-blue hover:underline">Terms and Conditions</Link>,{" "}
              <Link href="/legal/account-terms" target="_blank" className="font-semibold text-blue hover:underline">Account Registration Terms</Link> and{" "}
              <Link href="/legal/privacy-policy" target="_blank" className="font-semibold text-blue hover:underline">Privacy Policy</Link>.
            </span>
          </label>
        )}
        <label className="flex items-center gap-2">
          <input type="checkbox" name="remember" className="h-4 w-4 accent-[var(--blue)]" /> Remember me (stay signed in for 30 days)
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={rememberEmail} onChange={(e) => setRememberEmail(e.target.checked)} className="h-4 w-4 accent-[var(--blue)]" />
          Remember my email on this device
        </label>
      </div>
      {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="btn-3d w-full justify-center disabled:opacity-60">
        {busy ? "Please wait…" : mode == "login" ? "Sign in" : "Create account & get my card"}
      </button>
      <p className="text-center text-sm text-slate-600">
        {mode == "login" ? (
          <>New here? <Link href={`/register${keepNext}`} className="font-semibold text-blue hover:underline">Create an account</Link></>
        ) : (
          <>Already have an account? <Link href={`/login${keepNext}`} className="font-semibold text-blue hover:underline">Sign in</Link></>
        )}
      </p>
    </form>
  );
}
