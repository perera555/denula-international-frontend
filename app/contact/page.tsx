import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import OfficeMap from "@/components/OfficeMap";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Contact Us" };

const CHANNELS = [
  { icon: "💬", title: "Chat with our assistant", text: "Tap the gold button at the bottom right for instant answers, any time." },
  { icon: "📩", title: "Send an enquiry", text: "Every enquiry gets a reference number and a named team member." },
  { icon: "📅", title: "Book an appointment", text: "Meet us at the office or by phone or video — pick a time on the Appointments page." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader image="contact"
        eyebrow="Contact"
        title={<>Let&apos;s plan it <span className="text-metal">together</span></>}
        intro="Tell us what you need and the right division will reply — usually within one working day."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-5">
            {CHANNELS.map((channel) => (
              <TiltCard key={channel.title} className="flex gap-4 p-6">
                <span className="pop text-3xl">{channel.icon}</span>
                <div className="pop-sm">
                  <h3 className="font-semibold">{channel.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{channel.text}</p>
                </div>
              </TiltCard>
            ))}
          </div>
          {/* the form reads ?division=&subject= to pre-fill, so it needs a Suspense boundary */}
          <Suspense fallback={<div className="glass h-[520px] animate-pulse rounded-3xl" />}>
            <EnquiryForm />
          </Suspense>
        </div>
      </Section>
      <Section className="mt-20">
        <OfficeMap />
      </Section>
    </>
  );
}
