"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { DIVISIONS as COMPANY_DIVISIONS } from "@/lib/company";

const DIVISIONS = COMPANY_DIVISIONS.map((d) => ({ value: d.division as string, label: d.title }));

type Status = { kind: "idle" | "sending" | "done" | "error"; text?: string };

export default function EnquiryForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const initialDivision = DIVISIONS.some((d) => d.value == params.get("division")) ? params.get("division")! : "TRAVEL";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget; // currentTarget is cleared after the await below
    const form = new FormData(formElement);
    const text = (name: string) => {
      const value = String(form.get(name) ?? "").trim();
      return value == "" ? undefined : value;
    };
    const body: Record<string, unknown> = {
      division: text("division"),
      subject: text("subject"),
      message: text("message"),
      firstName: text("firstName"),
      lastName: text("lastName"),
      email: text("email"),
      phone: text("phone"),
      country: text("country"),
      website: text("website"), // honeypot
    };
    const itemType = params.get("itemType");
    const itemId = params.get("itemId");
    if (itemType && itemId) {
      body.itemType = itemType;
      body.itemId = itemId;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        setStatus({ kind: "error", text: result?.message ?? "Please check the form and try again." });
        return;
      }
      const reference = result?.reference;
      setStatus({
        kind: "done",
        text: reference ? `Thank you! Your reference is ${reference}. We'll be in touch soon.` : "Thank you! We'll be in touch soon.",
      });
      formElement.reset();
    } catch {
      setStatus({ kind: "error", text: "We couldn't send your enquiry. Please check your connection." });
    }
  }

  if (status.kind == "done") {
    return (
      <div className="glass rounded-3xl p-10 text-center">
        <div className="floaty mx-auto mb-6 h-16 w-16 rotate-45 rounded-2xl bg-gradient-to-br from-gold to-gold-deep" />
        <p className="font-display text-2xl font-semibold">Enquiry sent</p>
        <p className="mt-3 text-slate-600">{status.text}</p>
        <button onClick={() => setStatus({ kind: "idle" })} className="btn-ghost mt-6">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass grid gap-4 rounded-3xl p-7 md:grid-cols-2">
      <label className="md:col-span-2">
        <span className="mb-1.5 block text-sm text-slate-600">What can we help with?</span>
        <select name="division" defaultValue={initialDivision} className="field">
          {DIVISIONS.map((division) => (
            <option key={division.value} value={division.value}>
              {division.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-slate-600">First name *</span>
        <input name="firstName" required maxLength={100} className="field" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-slate-600">Last name</span>
        <input name="lastName" maxLength={100} className="field" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-slate-600">Email *</span>
        <input name="email" type="email" required className="field" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-slate-600">Phone / WhatsApp</span>
        <input name="phone" maxLength={30} className="field" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-slate-600">Country</span>
        <input name="country" maxLength={100} className="field" placeholder="Sri Lanka" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm text-slate-600">Subject *</span>
        <input name="subject" required minLength={3} maxLength={200} defaultValue={params.get("subject") ?? ""} className="field" />
      </label>
      <label className="md:col-span-2">
        <span className="mb-1.5 block text-sm text-slate-600">Message *</span>
        <textarea name="message" required minLength={5} maxLength={5000} rows={5} className="field" placeholder="Dates, number of people, budget, anything that helps…" />
      </label>
      {/* honeypot - hidden from people, bots fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex items-center gap-4 md:col-span-2">
        <button disabled={status.kind == "sending"} className="btn-3d disabled:opacity-60">
          {status.kind == "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {status.kind == "error" && <p className="text-sm text-red-300">{status.text}</p>}
      </div>
      <p className="text-xs opacity-70 md:col-span-2">
        We use your details only to answer your enquiry, as explained in our{" "}
        <Link href="/legal/privacy-policy" className="font-semibold underline">Privacy Policy</Link>.
      </p>
    </form>
  );
}
