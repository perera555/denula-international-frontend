"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchSlots, formatDateTime, formatTime, upcomingDays } from "@/lib/calendar";

type Props = { id: string; division: string; startAt: string; status: string; onChanged: (message: string) => void };

// Move or cancel an own appointment that hasn't started yet (account page)
export default function AppointmentActions({ id, division, startAt, status, onChanged }: Props) {
  const [open, setOpen] = useState<"move" | "cancel" | null>(null);
  const days = useMemo(() => upcomingDays(30), []);
  const [day, setDay] = useState(days[0].value);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open != "move") return;
    let stale = false;
    setSlots(null);
    setSlot(null);
    setError(null);
    fetchSlots(division, day)
      .then((list) => !stale && setSlots(list))
      .catch((err) => {
        if (stale) return;
        setSlots([]);
        setError(err.message);
      });
    return () => {
      stale = true;
    };
  }, [open, division, day]);

  if (status != "REQUESTED" && status != "CONFIRMED") return null;

  async function send(action: "reschedule" | "cancel", json: unknown, done: string) {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`/api/appointments/${id}/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(json),
      });
      const body = await response.json().catch(() => null);
      if (response.ok) onChanged(done);
      else setError(body?.message ?? "Something went wrong. Please try again.");
    } catch {
      setError("We couldn't connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const small = "rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold";
  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2">
        <button aria-expanded={open == "move"} onClick={() => setOpen(open == "move" ? null : "move")} className={`${small} text-blue hover:bg-sky`}>Change time</button>
        <button aria-expanded={open == "cancel"} onClick={() => { setError(null); setOpen(open == "cancel" ? null : "cancel"); }} className={`${small} text-red-600 hover:bg-red-50`}>Cancel appointment</button>
      </div>

      {open == "move" && (
        <div className="mt-3 space-y-3 rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Now: {formatDateTime(startAt)}. Our team needs to approve the new time.</p>
          <label className="block text-sm font-medium text-slate-700">
            New day
            <select value={day} onChange={(e) => setDay(e.target.value)} className="field mt-1">
              {days.map((d) => <option key={d.value} value={d.value}>{d.day} {d.date} {d.month}</option>)}
            </select>
          </label>
          {slots == null ? (
            <div className="h-16 animate-pulse rounded-xl bg-slate-200" />
          ) : slots.length == 0 ? (
            !error && <p className="text-sm text-slate-600">No free times on this day. Please choose another day.</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {slots.map((s) => (
                <button key={s} aria-pressed={slot == s} onClick={() => setSlot(s)} className={`rounded-xl border py-2 text-sm font-semibold ${slot == s ? "border-blue bg-blue text-white" : "border-slate-200 bg-white hover:border-blue"}`}>
                  {formatTime(s)}
                </button>
              ))}
            </div>
          )}
          <button disabled={!slot || busy} onClick={() => send("reschedule", { startAt: slot }, "New time requested. We'll confirm it shortly.")} className="btn-3d !px-4 !py-2 text-sm disabled:opacity-50">
            {busy ? "Saving…" : "Request this time"}
          </button>
        </div>
      )}

      {open == "cancel" && (
        <div className="mt-3 space-y-3 rounded-2xl bg-slate-50 p-4">
          <label className="block text-sm font-medium text-slate-700">
            Reason (optional)
            <input value={reason} onChange={(e) => setReason(e.target.value)} maxLength={1000} className="field mt-1" />
          </label>
          <button disabled={busy} onClick={() => send("cancel", { reason: reason.trim() || undefined }, "Appointment cancelled.")} className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50">
            {busy ? "Cancelling…" : "Yes, cancel this appointment"}
          </button>
        </div>
      )}
      {error && <p role="alert" className="mt-2 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}
