import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import TiltCard from "@/components/TiltCard";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, PageHeader, Section } from "@/components/ui";
import { getList } from "@/lib/api";
import type { Story } from "@/lib/types";

export const metadata: Metadata = { title: "Success Stories" };

async function Stories() {
  const { data, ok } = await getList<Story>("/api/success-stories?pageSize=30");
  if (data.length == 0) return <EmptyState what="stories" ok={ok} />;
  return (
    <div className="columns-1 gap-7 md:columns-2 lg:columns-3 [&>*]:mb-7">
      {data.map((story) => (
        <TiltCard key={story.id} className="break-inside-avoid overflow-hidden" max={6}>
          {story.photos[0] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={story.photos[0]} alt={story.name} loading="lazy" className="pop-sm max-h-72 w-full object-cover" />
          )}
          <div className="pop p-7">
            {story.featured && <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">★ Featured</span>}
            <h3 className="mt-1 text-lg font-semibold">{story.name}</h3>
            <p className="text-sm text-gold-deep">
              {[story.knownAs ?? story.jobTitle, story.country, story.visaYear].filter(Boolean).join(" · ")}
            </p>
            {story.quote && <p className="mt-4 font-display text-slate-700">“{story.quote}”</p>}
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{story.story}</p>
          </div>
        </TiltCard>
      ))}
    </div>
  );
}

export default function StoriesPage() {
  return (
    <>
      <PageHeader image="stories"
        eyebrow="Success stories"
        title={<>Real people. <span className="text-metal">Real journeys.</span></>}
        intro="Visas approved, careers started, families reunited — in our customers' own words."
      >
        <Link href="/account" className="btn-3d btn-gold">Share your story</Link>
      </PageHeader>
      <Section>
        <Suspense fallback={<GridSkeleton />}>
          <Stories />
        </Suspense>
      </Section>
    </>
  );
}
