import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, telLink } from "@/lib/company";

export const metadata: Metadata = {
  title: "Help Centre & FAQs",
  description: "Answers to common questions about enquiries, appointments, accounts, prices and payments at Denula International.",
  alternates: { canonical: "/help" },
};

// Answers describe how the website works today. Keep them in step with the
// site and the policies in lib/legal.ts.
const FAQS: { q: string; a: React.ReactNode; text: string }[] = [
  {
    q: "How do I ask about a service or a price?",
    text: "Open the service page or the Contact page and send an enquiry. You receive a reference number and our team replies to you.",
    a: (
      <>
        Open the service page or the <Link href="/contact" className="font-semibold text-blue hover:underline">Contact page</Link> and send an
        enquiry. You receive a reference number and our team replies to you.
      </>
    ),
  },
  {
    q: "Can I meet you or have a call?",
    text: "Yes. Book an office visit, phone call or video call on the Appointments page, Monday to Saturday, 09:00-17:00 Sri Lanka time. Our staff confirm each request.",
    a: (
      <>
        Yes. Book an office visit, phone call or video call on the{" "}
        <Link href="/appointments" className="font-semibold text-blue hover:underline">Appointments page</Link>, Monday to Saturday, 09:00-17:00
        Sri Lanka time. Our staff confirm each request.
      </>
    ),
  },
  {
    q: "Why are some prices shown as 'on request'?",
    text: "Many prices depend on quantities, supplier prices, exchange rates, duties and taxes, so we send a written quotation. Website prices are a guide.",
    a: "Many prices depend on quantities, supplier prices, exchange rates, duties and taxes, so we send a written quotation. Website prices are a guide.",
  },
  {
    q: "Can I pay online?",
    text: "Not at the moment. We send you a quotation or invoice that explains how to pay. We never ask for card numbers, PINs or passwords.",
    a: (
      <>
        Not at the moment. We send you a quotation or invoice that explains how to pay. We never ask for card numbers, PINs or passwords. See our{" "}
        <Link href="/legal/payment-policy" className="font-semibold text-blue hover:underline">Payment Policy</Link>.
      </>
    ),
  },
  {
    q: "What does a free account give me?",
    text: "You can see your enquiries and appointments in one place and you receive a free Denula member card.",
    a: (
      <>
        You can see your enquiries and appointments in one place and you receive a free Denula member card.{" "}
        <Link href="/register" className="font-semibold text-blue hover:underline">Create an account</Link>.
      </>
    ),
  },
  {
    q: "I forgot my password.",
    text: "Please contact us by phone or email and we will help you get back into your account.",
    a: "Please contact us by phone or email and we will help you get back into your account.",
  },
  {
    q: "Can you guarantee my visa?",
    text: "No. Only the government authority of the country decides a visa. We help with documents and bookings.",
    a: (
      <>
        No. Only the government authority of the country decides a visa. We help with documents and bookings. Please read our{" "}
        <Link href="/legal/visa-disclaimer" className="font-semibold text-blue hover:underline">Visa &amp; Immigration Disclaimer</Link>.
      </>
    ),
  },
  {
    q: "How do I make a complaint?",
    text: "Contact us with the subject 'Complaint'. Our Complaints Handling Policy explains what happens next.",
    a: (
      <>
        <Link href="/contact?subject=Complaint" className="font-semibold text-blue hover:underline">Contact us</Link> with the subject
        &quot;Complaint&quot;. Our <Link href="/legal/complaints-handling" className="font-semibold text-blue hover:underline">Complaints Handling Policy</Link>{" "}
        explains what happens next.
      </>
    ),
  },
  {
    q: "How do you use my personal information?",
    text: "Only to answer you and provide our services, as described in our Privacy Policy. We do not sell personal data.",
    a: (
      <>
        Only to answer you and provide our services, as described in our{" "}
        <Link href="/legal/privacy-policy" className="font-semibold text-blue hover:underline">Privacy Policy</Link>. We do not sell personal data.
      </>
    ),
  },
];

export default function HelpPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.text } })),
  };
  return (
    <div className="mx-auto max-w-4xl px-5 pb-10 pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-deep">Customer support</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy md:text-5xl">Help Centre &amp; FAQs</h1>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <a href={telLink(COMPANY.phones[0])} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 hover:ring-gold">
          <p className="text-xs uppercase tracking-wider text-slate-500">Call us</p>
          <p className="font-semibold text-navy">{COMPANY.phones[0]}</p>
        </a>
        <a href={`mailto:${COMPANY.emails[0]}`} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 hover:ring-gold">
          <p className="text-xs uppercase tracking-wider text-slate-500">Email</p>
          <p className="break-all font-semibold text-navy">{COMPANY.emails[0]}</p>
        </a>
        <Link href="/appointments" className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 hover:ring-gold">
          <p className="text-xs uppercase tracking-wider text-slate-500">Visit or call</p>
          <p className="font-semibold text-navy">Book an appointment</p>
        </Link>
      </div>

      <h2 id="faqs" className="mt-12 font-display text-2xl font-semibold text-navy">Frequently asked questions</h2>
      <div className="mt-4 space-y-3">
        {FAQS.map((f) => (
          <details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-slate-200 open:ring-gold">
            <summary className="cursor-pointer list-none font-semibold text-navy">
              <span className="mr-2 inline-block text-gold-deep transition group-open:rotate-90">▸</span>
              {f.q}
            </summary>
            <p className="mt-3 leading-relaxed text-slate-700">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
