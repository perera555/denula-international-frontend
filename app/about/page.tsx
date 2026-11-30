import type { Metadata } from "next";
import { Suspense } from "react";
import TiltCard from "@/components/TiltCard";
import GridSkeleton from "@/components/Skeleton";
import { PageHeader, Section } from "@/components/ui";
import { getList } from "@/lib/api";
import { imageUrl } from "@/lib/format";
import type { TeamMember } from "@/lib/types";

export const metadata: Metadata = { title: "About Us & Team" };

const VALUES = [
  { title: "Trust", text: "Licensed, transparent and accountable — every quotation in writing, every promise kept." },
  { title: "Reach", text: "Partners across the Middle East, Europe and Asia bring the world to your doorstep." },
  { title: "Care", text: "One team follows your case from the first enquiry to the day you arrive." },
];

async function Team() {
  const { data } = await getList<TeamMember>("/api/team?pageSize=50&view=public");
  if (data.length == 0) {
    return <p className="glass rounded-3xl p-10 text-center text-slate-600">Our team profiles are coming soon.</p>;
  }
  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
      {data.map((member) => {
        const photo = imageUrl(member.photo, "team/photos");
        return (
          <TiltCard key={member.id} className="p-6 text-center">
            <div className="pop mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-gold/50 bg-gradient-to-br from-sky to-gold/30 shadow-[0_20px_40px_-15px_rgba(245,197,107,0.6)]">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt={member.name} className="h-full w-full object-cover" />
              ) : (
                <span className="grid h-full place-items-center font-display text-3xl font-semibold">{member.name[0]}</span>
              )}
            </div>
            <h3 className="pop-sm mt-5 font-semibold">{member.name}</h3>
            <p className="pop-sm text-sm text-gold-deep">{member.position}</p>
            {member.bio && <p className="pop-sm mt-3 line-clamp-3 text-xs text-slate-500">{member.bio}</p>}
          </TiltCard>
        );
      })}
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader image="about"
        eyebrow="About Denula"
        title={<>A Sri Lankan company with a <span className="text-metal">global outlook</span></>}
        intro="Denula International (Pvt) Ltd brings six specialist divisions under one roof, so our customers get one trusted relationship for travel, careers, gems, vehicles, events and trade."
      />
      <Section>
        <div className="grid gap-7 md:grid-cols-3">
          {VALUES.map((value, i) => (
            <TiltCard key={value.title} className="p-8">
              <p className="pop font-display text-5xl font-semibold text-metal">0{i + 1}</p>
              <h3 className="pop-sm mt-4 text-xl font-semibold">{value.title}</h3>
              <p className="pop-sm mt-2 text-slate-600">{value.text}</p>
            </TiltCard>
          ))}
        </div>
      </Section>
      <Section className="mt-24">
        <h2 className="mb-8 text-3xl font-semibold text-navy">Meet our team</h2>
        <Suspense fallback={<GridSkeleton />}>
          <Team />
        </Suspense>
      </Section>
    </>
  );
}
