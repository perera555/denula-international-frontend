"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";
import { date, label } from "@/lib/format";

type User = { firstName: string; lastName: string; email: string; role: string };
type Membership = { cardNumber: string; tier: string; pointsBalance: number; lifetimePoints: number } | null;
type Row = { id: string; reference?: string; subject?: string; status?: string; division?: string; createdAt?: string; total?: string; currency?: string };

const TABS = [
  { key: "enquiries", label: "Enquiries" },
  { key: "quotations", label: "Quotations" },
  { key: "orders", label: "Orders" },
  { key: "travel", label: "Travel & visas" },
  { key: "jobs", label: "Job applications" },
  { key: "appointments", label: "Appointments" },
];

const TIER_COLOURS: Record<string, string> = {
  BLUE: "from-sky-400 to-indigo-600",
  BRONZE: "from-amber-300 to-orange-800",
  SILVER: "from-slate-200 to-slate-500",
  GOLD: "from-[#ffe2a3] to-[#c8902e]",
  PLATINUM: "from-zinc-100 via-violet-300 to-zinc-500",
};

export default function AccountView() {
  const router = useRouter();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [membership, setMembership] = useState<Membership>(null);
  const [tab, setTab] = useState("enquiries");
  const [rows, setRows] = useState<Row[] | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => setUser(body?.user ?? null))
      .catch(() => setUser(null));
    fetch("/api/me/membership")
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => setMembership(body?.data ?? null))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!user) return;
    setRows(null);
    fetch(`/api/me/${tab}?pageSize=20`)
      .then((response) => (response.ok ? response.json() : { data: [] }))
      .then((body) => setRows(body.data ?? []))
      .catch(() => setRows([]));
  }, [tab, user]);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/");
    router.refresh();
  }

  if (user === undefined) {
    return <div className="glass h-64 animate-pulse rounded-3xl" />;
  }

  if (user === null) {
    return (
      <div className="glass rounded-3xl p-12 text-center">
        <h1 className="text-3xl font-semibold">Please sign in</h1>
        <p className="mt-2 text-slate-600">Sign in to see your enquiries, quotations, orders and membership.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/login" className="btn-3d">Sign in</Link>
          <Link href="/register" className="btn-ghost">Create account</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">My account</p>
          <h1 className="mt-3 text-4xl font-semibold">Hello, {user.firstName}</h1>
          <p className="mt-1 text-slate-600">{user.email}</p>
        </div>
        <button onClick={signOut} className="btn-ghost">Sign out</button>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[22rem_1fr]">
        {/* 3D membership card */}
        <TiltCard className="h-fit !rounded-[1.6rem] p-0" max={14}>
          <div className={`pop-sm aspect-[1.586] rounded-[1.6rem] bg-gradient-to-br p-6 text-black ${TIER_COLOURS[membership?.tier ?? "BLUE"] ?? TIER_COLOURS.BLUE}`}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <p className="font-display text-lg font-bold tracking-wide">DENULA</p>
                <p className="rounded-full bg-black/20 px-3 py-1 text-xs font-semibold uppercase">{membership ? label(membership.tier) : "Member"}</p>
              </div>
              <div className="pop">
                <p className="text-xs uppercase opacity-70">Points balance</p>
                <p className="font-display text-3xl font-bold">{membership?.pointsBalance?.toLocaleString() ?? "—"}</p>
              </div>
              <div className="flex items-end justify-between text-sm">
                <p className="font-mono tracking-widest">{membership?.cardNumber ?? "Card issued on first enquiry"}</p>
                <p className="font-semibold">{user.firstName} {user.lastName}</p>
              </div>
            </div>
          </div>
        </TiltCard>

        <div className="glass rounded-3xl p-6">
          <div className="flex flex-wrap gap-2">
            {TABS.map((item) => (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  tab == item.key ? "bg-blue font-semibold text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-6">
            {rows == null ? (
              <div className="h-32 animate-pulse rounded-2xl bg-slate-100" />
            ) : rows.length == 0 ? (
              <p className="rounded-2xl bg-slate-100 p-8 text-center text-slate-600">
                Nothing here yet. <Link href="/contact" className="text-gold-deep hover:underline">Send an enquiry</Link>
              </p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {rows.map((row) => (
                  <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-medium">{row.subject ?? row.reference ?? row.id.slice(0, 8)}</p>
                      <p className="text-xs text-slate-500">
                        {[row.reference, row.division && label(row.division), date(row.createdAt)].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    {row.status && (
                      <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs text-gold-deep">{label(row.status)}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
