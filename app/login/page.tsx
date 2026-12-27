import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="relative mx-auto max-w-md px-6 pb-10 pt-14">
      <div className="floaty mx-auto mb-8 h-16 w-16 rotate-45 rounded-2xl bg-gradient-to-br from-gold to-gold-deep shadow-[0_20px_50px_-10px_rgba(245,197,107,0.7)]" />
      <h1 className="text-center text-4xl font-semibold">Welcome back</h1>
      <p className="mb-8 mt-2 text-center text-slate-600">Sign in to track your enquiries, quotations and bookings.</p>
      {/* the form reads ?next= and ?error=, so it needs a Suspense boundary */}
      <Suspense fallback={<div className="glass h-96 animate-pulse rounded-3xl" />}>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  );
}
