import type { Metadata } from "next";
import { Suspense } from "react";
import PersonCard, { type Person } from "@/components/PersonCard";
import { PageHeader, Section } from "@/components/ui";
import { getList } from "@/lib/api";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = { title: "Board of Directors" };

// Directors entered in the admin (team members with the DIRECTOR role);
// until then, the directors from the company structure.
async function Directors() {
  const { data } = await getList<Person>("/api/team?pageSize=20&view=public&role=DIRECTOR");
  const people: Person[] =
    data.length > 0 ? data : COMPANY.directors.map((d) => ({ id: d.name, name: d.name, position: d.title, bio: null, photo: null }));
  return (
    <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
      {people.map((person) => (
        <PersonCard key={person.id} person={person} large address={COMPANY.address} />
      ))}
    </div>
  );
}

export default function DirectorsPage() {
  return (
    <>
      <PageHeader
        image="about"
        eyebrow="Board of directors"
        title={<>The people who <span className="text-metal">lead Denula</span></>}
        intro={`${COMPANY.name} is led by its directors from our head office at ${COMPANY.address}.`}
      />
      <Section>
        <Suspense fallback={<div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2"><div className="glass h-96 animate-pulse rounded-3xl" /><div className="glass h-96 animate-pulse rounded-3xl" /></div>}>
          <Directors />
        </Suspense>
      </Section>
    </>
  );
}
