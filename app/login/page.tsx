import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="relative mx-auto max-w-md px-6 pb-10 pt-14">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/denula-logo.png" alt="Denula International logo" width={96} height={96} className="mx-auto mb-6 h-24 w-24 rounded-3xl bg-white p-1.5 shadow-[0_20px_50px_-15px_rgba(212,160,58,0.8)] ring-2 ring-gold/70" />
      <h1 className="text-center text-4xl font-semibold">Welcome back</h1>
      <p className="mb-8 mt-2 text-center text-slate-600">Sign in to track your enquiries, quotations and bookings.</p>
      {/* the form reads ?next= and ?error=, so it needs a Suspense boundary */}
      <Suspense fallback={<div className="glass h-96 animate-pulse rounded-3xl" />}>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  );
}
