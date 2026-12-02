import { Suspense } from "react";
import PersonCard, { type Person } from "./PersonCard";
import GridSkeleton from "./Skeleton";
import { Section, SectionTitle } from "./ui";
import { getList } from "@/lib/api";
import { COMPANY } from "@/lib/company";

type Member = Person & { roles?: string[] };

const sameName = (a: string, b: string) => a.toLowerCase().replace(/\s+/g, " ").trim() == b.toLowerCase().replace(/\s+/g, " ").trim();

// 1. Directors - always the two from the company, with their own photos.
//    If the admin has a team member with the same name, a photo, email or bio
//    entered there takes priority.
async function Directors() {
  const { data } = await getList<Member>("/api/team?pageSize=60&view=public");
  const people: Person[] = COMPANY.directors.map((d) => {
    const entered = data.find((m) => sameName(m.name, d.name));
    return {
      id: d.name,
      name: d.name,
      position: d.title,
      photo: entered?.photo ?? d.photo,
      email: entered?.email ?? d.email,
      bio: entered?.bio ?? null,
    };
  });
  return (
    <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
      {people.map((person) => (
        <PersonCard key={person.id} person={person} large address={COMPANY.address} />
      ))}
    </div>
  );
}

// 2. Our team - managers and staff entered in the admin (Team & directors)
async function OurTeam() {
  const { data } = await getList<Member>("/api/team?pageSize=60&view=public");
  const team = data.filter(
    (m) => !COMPANY.directors.some((d) => sameName(d.name, m.name)) && (m.roles?.includes("MANAGER") || m.roles?.includes("TEAM")),
  );
  if (team.length == 0) {
    return <p className="glass mx-auto max-w-2xl rounded-3xl p-10 text-center text-slate-600">Our team profiles are coming soon.</p>;
  }
  return (
    <div className="flex flex-wrap justify-center gap-7">
      {team.map((person) => (
        <div key={person.id} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.35rem)]">
          <PersonCard person={person} />
        </div>
      ))}
    </div>
  );
}

// Directors on top, our team underneath
export default function Leadership() {
  return (
    <>
      <Section>
        <SectionTitle eyebrow="Board of directors" title={<>Our <span className="text-gradient">directors</span></>} />
        <Suspense fallback={<GridSkeleton />}>
          <Directors />
        </Suspense>
      </Section>
      <Section className="mt-24">
        <SectionTitle eyebrow="The people behind every division" title={<>Our <span className="text-gradient">team</span></>} />
        <Suspense fallback={<GridSkeleton />}>
          <OurTeam />
        </Suspense>
      </Section>
    </>
  );
}
