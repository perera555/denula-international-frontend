import type { Metadata } from "next";
import { Suspense } from "react";
import AccountView from "@/components/AccountView";

export const metadata: Metadata = { title: "My account" };

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-14">
      {/* AccountView reads ?welcome=1 after sign-up, so it needs a Suspense boundary */}
      <Suspense fallback={<div className="glass h-64 animate-pulse rounded-3xl" />}>
        <AccountView />
      </Suspense>
    </div>
  );
}
