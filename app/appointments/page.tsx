import type { Metadata } from "next";
import { Suspense } from "react";
import AppointmentForm from "@/components/AppointmentForm";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Book an appointment" };

export default function AppointmentsPage() {
  return (
    <>
      <PageHeader
        image="appointments"
        eyebrow="Appointments"
        title={<>Meet our <span className="text-metal">specialists</span></>}
        intro="Visit our Kaduwela office, or talk by phone or video. Pick a free time below — it goes straight into our calendar."
      />
      <Section>
        {/* the form reads ?division=&subject= so it needs a Suspense boundary */}
        <Suspense fallback={<div className="glass h-[600px] animate-pulse rounded-[2rem]" />}>
          <AppointmentForm />
        </Suspense>
      </Section>
    </>
  );
}
