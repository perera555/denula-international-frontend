"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Sign in (POST /api/auth/login) and sign up (POST /api/auth/register, then sign in).
// The backend sets an httpOnly cookie; it lands on this domain through the /api proxy.
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function post(path: string, body: unknown) {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
      const issue = Array.isArray(result?.errors) ? result.errors[0]?.message : null;
      throw new Error(issue ?? result?.message ?? "Something went wrong. Please try again.");
    }
    return result;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    setBusy(true);
    setError(null);
    try {
      if (mode == "register") {
        await post("/api/auth/register", {
          firstName: value("firstName"),
          lastName: value("lastName"),
          email: value("email"),
          phone: value("phone") || undefined,
          password: String(form.get("password") ?? ""),
        });
      }
      await post("/api/auth/login", {
        email: value("email"),
        password: String(form.get("password") ?? ""),
        remember: form.get("remember") == "on",
      });
      router.push("/account");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-8">
      {mode == "register" && (
        <div className="grid grid-cols-2 gap-4">
          <label>
            <span className="mb-1.5 block text-sm text-slate-600">First name</span>
            <input name="firstName" required maxLength={50} className="field" />
          </label>
          <label>
            <span className="mb-1.5 block text-sm text-slate-600">Last name</span>
            <input name="lastName" required maxLength={50} className="field" />
          </label>
        </div>
      )}
      <label className="block">
        <span className="mb-1.5 block text-sm text-slate-600">Email</span>
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      {mode == "register" && (
        <label className="block">
          <span className="mb-1.5 block text-sm text-slate-600">Phone (optional)</span>
          <input name="phone" maxLength={20} className="field" />
        </label>
      )}
      <label className="block">
        <span className="mb-1.5 block text-sm text-slate-600">Password</span>
        <input
          name="password"
          type="password"
          required
          minLength={mode == "register" ? 8 : 1}
          maxLength={72}
          autoComplete={mode == "register" ? "new-password" : "current-password"}
          className="field"
        />
      </label>
      {mode == "login" && (
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" name="remember" className="accent-[var(--gold)]" /> Keep me signed in for 30 days
        </label>
      )}
      {error && <p className="rounded-xl bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
      <button disabled={busy} className="btn-3d w-full justify-center disabled:opacity-60">
        {busy ? "Please wait…" : mode == "login" ? "Sign in" : "Create account"}
      </button>
      <p className="text-center text-sm text-slate-600">
        {mode == "login" ? (
          <>New here? <Link href="/register" className="text-gold-deep hover:underline">Create an account</Link></>
        ) : (
          <>Already have an account? <Link href="/login" className="text-gold-deep hover:underline">Sign in</Link></>
        )}
      </p>
    </form>
  );
}
