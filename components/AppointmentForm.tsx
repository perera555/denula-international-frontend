"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DIVISIONS } from "@/lib/company";
import { TIME_ZONE, formatDateTime, formatTime, googleCalendarLink } from "@/lib/calendar";

const MODES = [
  { value: "IN_PERSON", icon: "🏢", label: "Office visit" },
  { value: "PHONE", icon: "📞", label: "Phone call" },
  { value: "VIDEO", icon: "🎥", label: "Video call" },
];

type Booked = { reference: string; startAt: string; endAt: string; subject: string; mode: string };

// Next 30 open days (Monday - Saturday) as YYYY-MM-DD in Sri Lanka time
function upcomingDays() {
  const days: { value: string; day: string; date: string; month: string }[] = [];
  const cursor = new Date();
  while (days.length < 30) {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" }).formatToParts(cursor);
    const get = (type: string) => parts.find((p) => p.type == type)!.value;
    if (get("weekday") != "Sun") {
      days.push({
        value: `${get("year")}-${get("month")}-${get("day")}`,
        day: get("weekday"),
        date: String(Number(get("day"))),
        month: cursor.toLocaleDateString("en-GB", { timeZone: TIME_ZONE, month: "short" }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export default function AppointmentForm() {
  const params = useSearchParams();
  const days = useMemo(upcomingDays, []);
  const [division, setDivision] = useState(DIVISIONS.some((d) => d.division == params.get("division")) ? params.get("division")! : "TRAVEL");
  const [day, setDay] = useState(days[0].value);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [mode, setMode] = useState("IN_PERSON");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState<Booked | null>(null);

  useEffect(() => {
    setSlots(null);
    setSlot(null);
    fetch(`/api/appointments/slots?division=${division}&date=${day}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => setSlots(body?.data?.slots ?? []))
      .catch(() => setSlots([]));
  }, [division, day]);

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
        return;
      }
      setBooked({ ...body.data, subject, mode });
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
        <p className="mt-4 text-sm text-slate-600">We&apos;ve added it to our office calendar and emailed you. Our team will confirm the time shortly.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={googleCalendarLink(booked)} target="_blank" rel="noreferrer" className="btn-3d">Add to my Google Calendar</a>
          <Link href="/account" className="btn-ghost">See my appointments</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="glass space-y-6 rounded-[2rem] p-7">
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
          <p className="mb-3 text-sm font-semibold text-navy">2. Choose a day</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {days.map((d) => (
              <button
                type="button"
                key={d.value}
                onClick={() => setDay(d.value)}
                className={`flex w-16 shrink-0 flex-col items-center rounded-2xl border py-2 transition ${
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
          ) : slots.length == 0 ? (
            <p className="rounded-2xl bg-slate-100 p-5 text-sm text-slate-600">No free times on this day. Please choose another day.</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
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

      <div className="glass h-fit space-y-4 rounded-[2rem] p-7">
        <p className="text-sm font-semibold text-navy">5. Your details</p>
        {slot && (
          <p className="rounded-2xl bg-gradient-to-r from-blue to-navy px-4 py-3 text-sm font-semibold text-white">📅 {formatDateTime(slot)}</p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <input name="firstName" required maxLength={100} placeholder="First name *" className="field" />
          <input name="lastName" maxLength={100} placeholder="Last name" className="field" />
        </div>
        <input name="email" type="email" required placeholder="Email *" className="field" />
        <input name="phone" maxLength={30} placeholder="Phone / WhatsApp" className="field" />
        <input name="subject" required minLength={3} maxLength={200} defaultValue={params.get("subject") ?? ""} placeholder="What is it about? *" className="field" />
        <textarea name="message" maxLength={5000} rows={3} placeholder="Anything we should prepare?" className="field" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button disabled={busy || !slot} className="btn-3d w-full justify-center disabled:opacity-50">
          {busy ? "Booking…" : "Book appointment"}
        </button>
        <p className="text-center text-xs text-slate-500">Monday – Saturday, 9:00 am – 5:00 pm</p>
      </div>
    </form>
  );
}
