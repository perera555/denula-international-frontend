import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PersonCard, { type Person } from "@/components/PersonCard";
import GridSkeleton from "@/components/Skeleton";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { getList } from "@/lib/api";

export const metadata: Metadata = { title: "Our Team" };

async function Members({ role, title }: { role: "MANAGER" | "TEAM"; title: string }) {
  const { data } = await getList<Person>(`/api/team?pageSize=60&view=public&role=${role}`);
  if (data.length == 0) return null;
  return (
    <Section className="mt-16">
      <SectionTitle eyebrow="Our team" title={title} />
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((person) => (
          <PersonCard key={person.id} person={person} />
        ))}
      </div>
    </Section>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHeader
        image="about"
        eyebrow="Our team"
        title={<>Specialists in <span className="text-metal">every division</span></>}
        intro="Meet the managers and staff who look after your vehicles, gems, travel, land, construction and import needs."
      >
        <Link href="/directors" className="btn-3d btn-gold">Meet our directors</Link>
      </PageHeader>
      <Suspense fallback={<Section><GridSkeleton /></Section>}>
        <Members role="MANAGER" title="Division managers" />
      </Suspense>
      <Suspense fallback={null}>
        <Members role="TEAM" title="Our staff" />
      </Suspense>
    </>
  );
}
