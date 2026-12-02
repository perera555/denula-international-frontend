import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import OfficeMap from "@/components/OfficeMap";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section } from "@/components/ui";
import { COMPANY, telLink } from "@/lib/company";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        image="contact"
        eyebrow="Contact"
        title={<>Let&apos;s talk <span className="text-metal">business</span></>}
        intro="Call, email or send an enquiry - the right team will reply, usually within one working day."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-5">
            <TiltCard className="p-6">
              <div className="pop-sm flex gap-4">
                <span className="text-3xl">📞</span>
                <div>
                  <h3 className="font-semibold text-navy">Telephone</h3>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {COMPANY.phones.map((phone) => (
                      <li key={phone}>
                        <a href={telLink(phone)} className="font-medium text-blue hover:underline">{phone}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltCard>
            <TiltCard className="p-6">
              <div className="pop-sm flex gap-4">
                <span className="text-3xl">✉️</span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-navy">Email</h3>
                  <ul className="mt-2 space-y-1.5">
                    {COMPANY.emails.map((email) => (
                      <li key={email} className="truncate">
                        <a href={`mailto:${email}`} className="font-medium text-blue hover:underline">{email}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltCard>
            <TiltCard className="p-6">
              <div className="pop-sm flex gap-4">
                <span className="text-3xl">📍</span>
                <div>
                  <h3 className="font-semibold text-navy">Head office</h3>
                  <p className="mt-1 text-slate-600">{COMPANY.address}</p>
                  <p className="mt-1 text-sm text-slate-500">Monday – Saturday, 9:00 am – 5:00 pm</p>
                </div>
              </div>
            </TiltCard>
            <TiltCard className="p-6">
              <div className="pop-sm flex gap-4">
                <span className="text-3xl">🌐</span>
                <div>
                  <h3 className="font-semibold text-navy">Website</h3>
                  <p className="mt-1 font-medium text-blue">{COMPANY.website}</p>
                </div>
              </div>
            </TiltCard>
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
