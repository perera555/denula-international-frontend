"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DIVISIONS } from "@/lib/company";
import { fetchSlots, formatDateTime, formatTime, upcomingDays } from "@/lib/calendar";
import { GoogleButton } from "./GoogleSignIn";

const MODES = [
  { value: "IN_PERSON", icon: "🏢", label: "Office visit" },
  { value: "PHONE", icon: "📞", label: "Phone call" },
  { value: "VIDEO", icon: "🎥", label: "Video call" },
];

const DAYS_PER_PAGE = 12; // two working weeks

type Booked = { reference: string; startAt: string; endAt: string; emailSent?: boolean };
type Visitor = { firstName: string; lastName: string; email: string; phone: string; isCustomer: boolean };

export default function AppointmentForm() {
  const params = useSearchParams();
  const days = useMemo(() => upcomingDays(), []);
  const [division, setDivision] = useState(DIVISIONS.some((d) => d.division == params.get("division")) ? params.get("division")! : "TRAVEL");
  const [day, setDay] = useState(days[0].value);
  const [week, setWeek] = useState(0);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [mode, setMode] = useState("IN_PERSON");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState<Booked | null>(null);

  const [autoPicked, setAutoPicked] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  // undefined = still checking, null = not signed in
  const [visitor, setVisitor] = useState<Visitor | null | undefined>(undefined);

  // signed in: fill in the contact details
  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((body) =>
        setVisitor(
          body?.user
            ? {
                firstName: body.user.firstName,
                lastName: body.user.lastName ?? "",
                email: body.user.email,
                phone: body.customer?.phone ?? "",
                isCustomer: body.user.role == "CUSTOMER",
              }
            : null,
        ),
      )
      .catch(() => setVisitor(null));
  }, []);

  useEffect(() => {
    let cancelled = false;
    setSlots(null);
    setSlot(null);
    setSlotsError(null);
    fetchSlots(division, day)
      .then((list) => {
        if (cancelled) return;
        // first visit: jump to the next day that has free times (e.g. today after office hours)
        if (list.length == 0 && !autoPicked) {
          const next = days.findIndex((d) => d.value == day) + 1;
          if (next > 0 && next < days.length && next < 7) {
            setDay(days[next].value);
            setWeek(Math.floor(next / DAYS_PER_PAGE));
            return;
          }
        }
        setAutoPicked(true);
        setSlots(list);
      })
      .catch((err) => {
        if (cancelled) return;
        setSlots([]);
        setSlotsError(err.message);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- autoPicked only matters for the first load
  }, [division, day, days, reload]);

  // come back to this page, with the same service, after signing in
  const here = `/appointments?${new URLSearchParams({ division, ...(params.get("subject") ? { subject: params.get("subject")! } : {}) })}`;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!slot) {
      setError("Please choose a time.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim() || undefined;
    const subject = text("subject") ?? "Appointment";
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          division,
          subject,
          message: text("message"),
          mode,
          startAt: slot,
          firstName: text("firstName"),
          lastName: text("lastName"),
          email: text("email"),
          phone: text("phone"),
          website: text("website"),
        }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(body?.message ?? "We couldn't book that time. Please choose another.");
        if (response.status == 409) setReload((n) => n + 1); // someone was faster: show what is left
        return;
      }
      setBooked(body.data);
    } catch {
      setError("We couldn't connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (booked) {
    return (
      <div className="glass mx-auto max-w-2xl rounded-[2rem] p-10 text-center">
        <div className="floaty mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-blue to-navy text-4xl shadow-2xl">📅</div>
        <h2 className="mt-6 text-3xl font-semibold text-navy">Appointment requested</h2>
        <p className="mt-2 text-slate-600">Reference <b className="font-mono">{booked.reference}</b></p>
        <p className="mt-6 inline-block rounded-2xl bg-sky px-6 py-4 font-display text-xl font-semibold text-navy">{formatDateTime(booked.startAt)}</p>
        <p className="mt-4 text-sm text-slate-600">Status: <b>Pending</b>. Our team will confirm the time shortly{booked.emailSent ? ", and we've emailed you a copy" : ""}. Please keep your reference number.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {visitor ? (
            <Link href="/account" className="btn-3d">See my appointments</Link>
          ) : (
            <Link href="/register" className="btn-3d">Create an account to follow it</Link>
          )}
          <Link href="/" className="btn-ghost">Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-4xl gap-6">
      {visitor === null && (
        <div className="glass flex min-w-0 flex-wrap items-center justify-between gap-4 rounded-[2rem] p-6">
          <div className="min-w-0 flex-1 basis-64">
            <p className="font-semibold text-navy">Sign in to manage your booking</p>
            <p className="text-sm text-slate-600">
              See its status, change the time or cancel online. Or use{" "}
              <Link href={`/login?next=${encodeURIComponent(here)}`} className="font-semibold text-blue hover:underline">email and password</Link>.
              You can also book below without an account.
            </p>
          </div>
          <div className="w-full sm:w-64"><GoogleButton next={here} /></div>
        </div>
      )}
      <div className="glass min-w-0 space-y-7 rounded-[2rem] p-6 md:p-8">
        <div>
          <p className="mb-3 text-sm font-semibold text-navy">1. Which division?</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {DIVISIONS.map((d) => (
              <button
                type="button"
                key={d.division}
                onClick={() => setDivision(d.division)}
                className={`flex items-center gap-2 rounded-2xl border px-3 py-3 text-left text-sm transition ${
                  division == d.division ? "border-blue bg-blue text-white shadow-[0_5px_0_#12307f]" : "border-slate-200 bg-white hover:border-gold"
                }`}
              >
                <span className="text-lg">{d.icon}</span> {d.short}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-navy">2. Choose a day</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={week == 0}
                onClick={() => setWeek(week - 1)}
                aria-label="Earlier days"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-lg disabled:opacity-30"
              >
                ‹
              </button>
              <button
                type="button"
                disabled={(week + 1) * DAYS_PER_PAGE >= days.length}
                onClick={() => setWeek(week + 1)}
                aria-label="Later days"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-lg disabled:opacity-30"
              >
                ›
              </button>
            </div>
          </div>
          {/* two weeks (Mon - Sat) at a time, wraps instead of scrolling sideways */}
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {days.slice(week * DAYS_PER_PAGE, (week + 1) * DAYS_PER_PAGE).map((d) => (
              <button
                type="button"
                key={d.value}
                onClick={() => setDay(d.value)}
                className={`flex flex-col items-center rounded-2xl border py-2 transition ${
                  day == d.value ? "border-gold bg-gold text-navy shadow-[0_5px_0_#7a5212]" : "border-slate-200 bg-white hover:border-gold"
                }`}
              >
                <span className="text-[11px] uppercase">{d.day}</span>
                <span className="font-display text-xl font-bold">{d.date}</span>
                <span className="text-[11px]">{d.month}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-navy">3. Pick a time <span className="font-normal text-slate-500">(Sri Lanka time)</span></p>
          {slots == null ? (
            <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
          ) : slotsError ? (
            <p role="alert" className="rounded-2xl bg-red-50 p-5 text-sm text-red-700">
              {slotsError}{" "}
              <button type="button" onClick={() => setReload((n) => n + 1)} className="font-semibold underline">Try again</button>
            </p>
          ) : slots.length == 0 ? (
            <p className="rounded-2xl bg-slate-100 p-5 text-sm text-slate-600">No free times on this day. Please choose another day.</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {slots.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setSlot(s)}
                  className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                    slot == s ? "border-blue bg-blue text-white shadow-[0_4px_0_#12307f]" : "border-slate-200 bg-white hover:border-blue"
                  }`}
                >
                  {formatTime(s)}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-navy">4. How would you like to meet?</p>
          <div className="grid grid-cols-3 gap-2">
            {MODES.map((m) => (
              <button
                type="button"
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`rounded-2xl border py-3 text-sm transition ${mode == m.value ? "border-blue bg-sky font-semibold text-blue" : "border-slate-200 bg-white"}`}
              >
                <span className="block text-xl">{m.icon}</span>
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="glass min-w-0 space-y-4 rounded-[2rem] p-6 md:p-8">
        <p className="text-sm font-semibold text-navy">5. Your details</p>
        {slot && (
          <p className="rounded-2xl bg-gradient-to-r from-blue to-navy px-4 py-3 text-sm font-semibold text-white">📅 {formatDateTime(slot)}</p>
        )}
        {!slot && <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">⬆ Choose a day and time above first.</p>}
        {/* key: filled in again once we know who is signed in */}
        <div key={visitor?.email ?? "guest"} className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">First name *</span>
            <input name="firstName" required maxLength={100} autoComplete="given-name" defaultValue={visitor?.firstName} className="field" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Last name</span>
            <input name="lastName" maxLength={100} autoComplete="family-name" defaultValue={visitor?.lastName} className="field" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Email *</span>
            <input name="email" type="email" required autoComplete="email" defaultValue={visitor?.email} readOnly={visitor?.isCustomer} className="field read-only:bg-slate-100" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Phone / WhatsApp</span>
            <input name="phone" maxLength={30} autoComplete="tel" defaultValue={visitor?.phone} className="field" />
          </label>
        </div>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">What is it about? *</span>
          <input name="subject" required minLength={3} maxLength={200} defaultValue={params.get("subject") ?? ""} className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Anything we should prepare?</span>
          <textarea name="message" maxLength={5000} rows={3} className="field" />
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button disabled={busy || !slot} className="btn-3d w-full justify-center disabled:opacity-50">
          {busy ? "Sending…" : "Request appointment"}
        </button>
        <p className="text-center text-xs text-slate-500">Monday – Saturday, 9:00 am – 5:00 pm</p>
        <p className="text-center text-xs text-slate-500">
          We use your details only to arrange your appointment, as explained in our{" "}
          <Link href="/legal/privacy-policy" className="font-semibold text-blue hover:underline">Privacy Policy</Link>.
        </p>
      </div>
    </form>
  );
}
