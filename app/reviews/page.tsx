import type { Metadata } from "next";
import { Suspense } from "react";
import ReviewCard from "@/components/ReviewCard";
import ReviewForm from "@/components/ReviewForm";
import TiltCard from "@/components/TiltCard";
import GridSkeleton from "@/components/Skeleton";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { getDenulaReviews, getDenulaStories } from "@/lib/reviews";

export const metadata: Metadata = { title: "Reviews & Success Stories" };

async function Reviews() {
  const { reviews, summary, samples } = await getDenulaReviews(30);
  return (
    <>
      {samples && (
        <p className="mb-6 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          These are sample reviews to show the layout. They will be replaced automatically by real customer reviews.
        </p>
      )}
      <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
        <div className="space-y-6">
          <TiltCard className="bg-gradient-to-br from-navy via-blue to-violet-700 p-7 text-center text-white">
            <p className="pop font-display text-6xl font-bold">{summary.average ?? "–"}</p>
            <p className="pop-sm mt-1 text-2xl text-gold">{"★".repeat(Math.round(summary.average ?? 0))}</p>
            <p className="pop-sm mt-1 text-sm text-white/70">{samples ? "Sample rating" : `${summary.count} reviews`}</p>
            <div className="pop-sm mt-5 space-y-1.5">
              {summary.stars.map((row) => (
                <div key={row.stars} className="flex items-center gap-2 text-xs">
                  <span className="w-6">{row.stars}★</span>
                  <span className="h-2 flex-1 rounded-full bg-white/15">
                    <span className="block h-2 rounded-full bg-gold" style={{ width: `${summary.count ? (row.count / summary.count) * 100 : 0}%` }} />
                  </span>
                  <span className="w-6 text-right">{row.count}</span>
                </div>
              ))}
            </div>
          </TiltCard>
          <ReviewForm />
        </div>
        <div className="grid h-fit gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </>
  );
}

async function Stories() {
  const stories = await getDenulaStories();
  if (stories.length == 0) {
    return <p className="glass mx-auto max-w-2xl rounded-3xl p-10 text-center text-slate-600">Our customers&apos; success stories are coming soon.</p>;
  }
  return (
    <div className="columns-1 gap-7 md:columns-2 lg:columns-3 [&>*]:mb-7">
      {stories.map((story) => (
        <TiltCard key={story.id} className="break-inside-avoid overflow-hidden" max={6}>
          {story.photos[0] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={story.photos[0]} alt={story.name} loading="lazy" className="pop-sm max-h-72 w-full object-cover" />
          )}
          <div className="pop p-7">
            <h3 className="text-lg font-semibold text-navy">{story.name}</h3>
            <p className="text-sm text-gold-deep">{[story.knownAs ?? story.jobTitle, story.country].filter(Boolean).join(" · ")}</p>
            {story.quote && <p className="mt-4 font-display text-slate-700">“{story.quote}”</p>}
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{story.story}</p>
          </div>
        </TiltCard>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        image="contact"
        eyebrow="Reviews & success stories"
        title={<>What our customers <span className="text-metal">say</span></>}
        intro="Reviews from customers of every Denula division, and the success stories we're proud of."
      />
      <Section>
        <SectionTitle eyebrow="Customer reviews" title="Reviews" />
        <Suspense fallback={<GridSkeleton />}>
          <Reviews />
        </Suspense>
      </Section>
      <Section className="mt-24">
        <SectionTitle eyebrow="Proud moments" title="Success stories" />
        <Suspense fallback={<GridSkeleton />}>
          <Stories />
        </Suspense>
      </Section>
    </>
  );
}
