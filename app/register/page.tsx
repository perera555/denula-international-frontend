import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import MemberCard from "@/components/MemberCard";

export const metadata: Metadata = { title: "Create an account" };

const PERKS = ["Earn 1 point for every Rs. 100 you spend", "Apply for gift cards at 7,500, 10,000 and 20,000 points", "Member-only offers from all six divisions", "Track enquiries, quotations and appointments"];

export default function RegisterPage() {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-10 pt-14 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-deep">Free membership</p>
        <h1 className="mt-3 text-4xl font-semibold text-navy md:text-5xl">Join Denula &amp; get your member card</h1>
        <p className="mt-4 text-slate-600">Your card is issued the moment you sign up. You&apos;ll see it in your account straight away.</p>
        <div className="mt-8 max-w-sm">
          <MemberCard name="Your name" tier="BLUE" />
        </div>
        <ul className="mt-8 space-y-2">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-2 text-slate-700">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-blue text-xs text-white">✓</span> {perk}
            </li>
          ))}
        </ul>
      </div>
      {/* the form reads ?next= and ?error=, so it needs a Suspense boundary */}
      <Suspense fallback={<div className="glass h-96 animate-pulse rounded-3xl" />}>
        <AuthForm mode="register" />
      </Suspense>
    </div>
  );
}
