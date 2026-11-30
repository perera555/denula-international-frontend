import type { Metadata } from "next";
import { Suspense } from "react";
import AdminApp from "@/components/admin/AdminApp";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-8">
      {/* AdminApp reads ?tab=, so it needs a Suspense boundary */}
      <Suspense fallback={<div className="glass h-96 animate-pulse rounded-3xl" />}>
        <AdminApp />
      </Suspense>
    </div>
  );
}
