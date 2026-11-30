import type { Metadata } from "next";
import { Suspense } from "react";
import ReviewForm from "@/components/ReviewForm";
import TiltCard from "@/components/TiltCard";
import GridSkeleton from "@/components/Skeleton";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { getJson, getList } from "@/lib/api";
import { DIVISIONS } from "@/lib/company";
import { date } from "@/lib/format";
import type { Story } from "@/lib/types";

export const metadata: Metadata = { title: "Reviews & Success Stories" };

type Review = { id: string; division: string; rating: number; title: string | null; body: string; createdAt: string; author: string; photo: string | null; country: string | null; source?: string | null };
type Summary = { average: number | null; count: number; stars: { stars: number; count: number }[] };

const divisionName = (value: string) => DIVISIONS.find((d) => d.division == value)?.title ?? value;
const Stars = ({ n }: { n: number }) => <span className="tracking-tight text-gold">{"★".repeat(n)}<span className="text-slate-300">{"★".repeat(5 - n)}</span></span>;

async function Reviews() {
  const result = await getJson<{ data: Review[]; summary: Summary }>("/api/reviews?pageSize=30");
  const reviews = result?.data ?? [];
  const summary = result?.summary;
  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
      <div className="space-y-6">
        <TiltCard className="bg-gradient-to-br from-navy to-blue p-7 text-center text-white">
          <p className="pop font-display text-6xl font-bold">{summary?.average ?? "–"}</p>
          <p className="pop-sm mt-1 text-2xl text-gold">{"★".repeat(Math.round(summary?.average ?? 0))}</p>
          <p className="pop-sm mt-1 text-sm text-white/70">{summary?.count ?? 0} reviews</p>
          <div className="pop-sm mt-5 space-y-1.5">
            {(summary?.stars ?? []).map((row) => (
              <div key={row.stars} className="flex items-center gap-2 text-xs">
                <span className="w-6">{row.stars}★</span>
                <span className="h-2 flex-1 rounded-full bg-white/15">
                  <span className="block h-2 rounded-full bg-gold" style={{ width: `${summary?.count ? (row.count / summary.count) * 100 : 0}%` }} />
                </span>
                <span className="w-6 text-right">{row.count}</span>
              </div>
            ))}
          </div>
        </TiltCard>
        <ReviewForm />
      </div>
      {reviews.length == 0 ? (
        <p className="glass h-fit rounded-3xl p-10 text-center text-slate-600">No reviews yet — be the first to write one!</p>
      ) : (
        <div className="columns-1 gap-6 md:columns-2 [&>*]:mb-6">
          {reviews.map((review) => (
            <TiltCard key={review.id} className="break-inside-avoid p-6" max={6}>
              <div className="pop-sm flex items-center justify-between gap-3">
                <Stars n={review.rating} />
                <span className="rounded-full bg-sky px-2.5 py-0.5 text-[11px] font-semibold text-blue">{divisionName(review.division)}</span>
              </div>
              {review.title && <h3 className="pop mt-3 font-semibold text-navy">{review.title}</h3>}
              <p className="pop-sm mt-2 text-sm leading-relaxed text-slate-600">“{review.body}”</p>
              <div className="pop-sm mt-4 flex items-center gap-3">
                {review.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={review.photo} alt="" className="h-9 w-9 rounded-full object-cover" />
                ) : (
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-blue to-navy text-sm font-semibold text-white">{review.author[0]}</span>
                )}
                <div>
                  <p className="text-sm font-semibold text-navy">{review.author}</p>
                  <p className="text-xs text-slate-500">{[review.country, date(review.createdAt)].filter(Boolean).join(" · ")}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      )}
    </div>
  );
}

async function Stories() {
  const { data } = await getList<Story>("/api/success-stories?pageSize=30");
  if (data.length == 0) return <p className="glass rounded-3xl p-10 text-center text-slate-600">Success stories are coming soon.</p>;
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
            <h3 className="mt-1 text-lg font-semibold text-navy">{story.name}</h3>
            <p className="text-sm text-gold-deep">{[story.knownAs ?? story.jobTitle, story.country, story.visaYear].filter(Boolean).join(" · ")}</p>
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
        intro="Honest reviews from customers of every Denula division, and the success stories we're proud of."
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
