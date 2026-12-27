"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import AppointmentActions from "./AppointmentActions";
import MemberCard from "./MemberCard";
import MemberGifts, { type Gift } from "./MemberGifts";
import { Avatar, type Me } from "./Nav";
import { APPOINTMENT_STATUS, formatDateTime, googleCalendarLink } from "@/lib/calendar";
import { DIVISIONS } from "@/lib/company";
import { date, label } from "@/lib/format";

type Membership = { cardNumber: string; tier: string; pointsBalance: number; lifetimePoints: number; gifts?: Gift[]; earning?: { perPoint: Record<string, number> } } | null;
type Row = {
  id: string;
  reference?: string;
  subject?: string;
  status?: string;
  division?: string;
  createdAt?: string;
  startAt?: string;
  endAt?: string;
  mode?: string;
  place?: string;
  cancelReason?: string | null;
};

const TABS = [
  { key: "appointments", label: "📅 Appointments" },
  { key: "enquiries", label: "📨 Enquiries" },
  { key: "quotations", label: "🧾 Quotations" },
];

const STATUS_COLOURS: Record<string, string> = {
  REQUESTED: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-emerald-100 text-emerald-800",
  COMPLETED: "bg-slate-100 text-slate-600",
  CANCELLED: "bg-red-100 text-red-700",
  REJECTED: "bg-red-100 text-red-700",
  NO_SHOW: "bg-red-100 text-red-700",
};

const divisionName = (value?: string) => DIVISIONS.find((d) => d.division == value)?.title ?? (value ? label(value) : "");

export default function AccountView() {
  const router = useRouter();
  const params = useSearchParams();
  const welcome = params.get("welcome") == "1";
  const fileRef = useRef<HTMLInputElement>(null);
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [membership, setMembership] = useState<Membership>(null);
  const [tab, setTab] = useState("appointments");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);

  const loadMe = useCallback(() => {
    fetch("/api/auth/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => setMe(body?.user ?? null))
      .catch(() => setMe(null));
  }, []);

  const loadMembership = useCallback(() => {
    fetch("/api/me/membership")
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => setMembership(body?.data ?? null))
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadMe();
    loadMembership();
  }, [loadMe, loadMembership]);

  useEffect(() => {
    if (!me) return;
    setRows(null);
    fetch(`/api/me/${tab}?pageSize=20`)
      .then((response) => (response.ok ? response.json() : { data: [] }))
      .then((body) => setRows(body.data ?? []))
      .catch(() => setRows([]));
  }, [tab, me, reload]);

  async function uploadPhoto(file: File | undefined) {
    if (!file) return;
    setPhotoMessage("Uploading…");
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/auth/photo", { method: "POST", body: form }).catch(() => null);
    const body = await response?.json().catch(() => null);
    setPhotoMessage(response?.ok ? "Photo updated ✓" : (body?.message ?? "Upload failed."));
    if (response?.ok) loadMe();
  }

  async function removePhoto() {
    await fetch("/api/auth/photo", { method: "DELETE" }).catch(() => null);
    setPhotoMessage("Photo removed.");
    loadMe();
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/");
    router.refresh();
  }

  if (me === undefined) {
    return <div className="glass h-64 animate-pulse rounded-3xl" />;
  }

  if (me === null) {
    return (
      <div className="glass rounded-3xl p-12 text-center">
        <h1 className="text-3xl font-semibold text-navy">Please sign in</h1>
        <p className="mt-2 text-slate-600">Sign in to see your member card, appointments, enquiries and quotations.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/login" className="btn-3d">Sign in</Link>
          <Link href="/register" className="btn-ghost">Create account</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {welcome && (
        <div className="slide-in mb-8 rounded-3xl bg-gradient-to-r from-blue to-navy p-6 text-white shadow-[0_8px_0_#d4a03a]">
          <p className="text-2xl font-semibold">🎉 Welcome to Denula, {me.firstName}!</p>
          <p className="mt-1 text-white/80">Your free member card is ready below. Show your card number at our office to earn points.</p>
        </div>
      )}

      {/* profile header */}
      <div className="glass flex flex-wrap items-center justify-between gap-6 rounded-3xl p-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <Avatar me={me} size={88} />
            <button
              onClick={() => fileRef.current?.click()}
              aria-label="Change profile picture"
              className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-gold text-sm shadow-[0_4px_0_#7a5212] transition hover:-translate-y-0.5"
            >
              📷
            </button>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => uploadPhoto(e.target.files?.[0])} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-deep">My account</p>
            <h1 className="mt-1 text-3xl font-semibold text-navy">{me.firstName} {me.lastName}</h1>
            <p className="break-all text-slate-600">{me.email}</p>
            {me.googleLinked && <p className="mt-1 inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-800">✓ Google account linked</p>}
            <p className="mt-1 text-xs text-slate-500">
              {photoMessage ?? "Tap 📷 to add a profile picture (JPG, PNG or WEBP, up to 5 MB)."}
              {me.photoUrl && !photoMessage && (
                <button onClick={removePhoto} className="ml-2 font-semibold text-red-600 hover:underline">Remove photo</button>
              )}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href="/appointments" className="btn-3d">Book appointment</Link>
          <button onClick={signOut} className="btn-ghost">Sign out</button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[22rem_1fr]">
        <div>
          <MemberCard
            name={`${me.firstName} ${me.lastName ?? ""}`}
            tier={membership?.tier ?? "BLUE"}
            cardNumber={membership?.cardNumber}
            points={membership?.pointsBalance}
          />
          {membership && (
            <p className="mt-4 text-center text-sm text-slate-600">
              Lifetime points: <b className="text-navy">{membership.lifetimePoints.toLocaleString()}</b>
            </p>
          )}
          {membership?.gifts && (
            <MemberGifts
              gifts={membership.gifts}
              lifetimePoints={membership.lifetimePoints}
              rupeesPerPoint={membership.earning?.perPoint.LKR ?? 100}
              onChanged={loadMembership}
            />
          )}
        </div>

        <div className="glass rounded-3xl p-6">
          <div className="flex flex-wrap gap-2">
            {TABS.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setTab(item.key);
                  setNotice(null);
                }}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  tab == item.key ? "bg-blue font-semibold text-white shadow-[0_4px_0_#12307f]" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-6">
            {notice && <p role="status" className="mb-4 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}
            {rows == null ? (
              <div className="h-32 animate-pulse rounded-2xl bg-slate-100" />
            ) : rows.length == 0 ? (
              <p className="rounded-2xl bg-slate-100 p-8 text-center text-slate-600">
                Nothing here yet.{" "}
                <Link href={tab == "appointments" ? "/appointments" : "/contact"} className="font-semibold text-blue hover:underline">
                  {tab == "appointments" ? "Book an appointment" : "Send an enquiry"}
                </Link>
              </p>
            ) : (
              <ul className="space-y-3">
                {rows.map((row) => (
                  <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-4">
                      {row.startAt && (
                        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-center leading-tight text-white shadow-[0_4px_0_#d4a03a]">
                          <span>
                            <span className="block font-display text-xl font-bold">
                              {new Date(row.startAt).toLocaleDateString("en-GB", { timeZone: "Asia/Colombo", day: "numeric" })}
                            </span>
                            <span className="block text-[10px] uppercase">
                              {new Date(row.startAt).toLocaleDateString("en-GB", { timeZone: "Asia/Colombo", month: "short" })}
                            </span>
                          </span>
                        </span>
                      )}
                      <div>
                        <p className="font-semibold text-navy">{row.subject ?? row.reference}</p>
                        {row.startAt && <p className="text-sm font-medium text-blue">🕘 {formatDateTime(row.startAt)}</p>}
                        <p className="text-xs text-slate-500">
                          {[row.reference, divisionName(row.division), row.mode && label(row.mode), !row.startAt && date(row.createdAt)].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {row.status && (
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_COLOURS[row.status] ?? "bg-gold-soft text-gold-deep"}`}>{(row.startAt && APPOINTMENT_STATUS[row.status]) || label(row.status)}</span>
                      )}
                      {row.startAt && row.endAt && row.status == "CONFIRMED" && (
                        <a
                          href={googleCalendarLink({ subject: row.subject ?? "Appointment", reference: row.reference ?? "", startAt: row.startAt, endAt: row.endAt, mode: row.mode })}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-blue hover:bg-sky"
                        >
                          + Google Calendar
                        </a>
                      )}
                    </div>
                    {row.startAt && row.cancelReason && <p className="w-full text-sm text-slate-600">Reason: {row.cancelReason}</p>}
                    {row.startAt && row.status == "CONFIRMED" && row.place && <p className="w-full break-words text-sm text-slate-600">📍 {row.place}</p>}
                    {row.startAt && row.status && new Date(row.startAt) > new Date() && (
                      <AppointmentActions
                        id={row.id}
                        division={row.division ?? ""}
                        startAt={row.startAt}
                        status={row.status}
                        onChanged={(message) => {
                          setNotice(message);
                          setReload((n) => n + 1);
                        }}
                      />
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
