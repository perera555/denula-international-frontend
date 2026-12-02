import Link from "next/link";
import ReviewCard from "./ReviewCard";
import TiltCard from "./TiltCard";
import { SectionTitle } from "./ui";
import { getDenulaReviews } from "@/lib/reviews";

// Home page: rating summary + the latest Denula reviews moving across the page
// (samples until real ones exist). Hover pauses the row.
export default async function ReviewsSection() {
  const { reviews, summary, samples } = await getDenulaReviews(12);
  const doubled = [...reviews, ...reviews];

  return (
    <section className="mt-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Customer reviews" title={<>What our customers <span className="text-gradient">say</span></>}>
          <div className="flex items-center gap-3">
            <TiltCard className="flex items-center gap-3 bg-gradient-to-br from-navy via-blue to-violet-700 px-5 py-3 text-white" max={8}>
              <span className="pop font-display text-3xl font-bold">{summary.average ?? "–"}</span>
              <span className="pop-sm leading-tight">
                <span className="block text-gold">{"★".repeat(Math.round(summary.average ?? 0))}</span>
                <span className="block text-xs text-white/75">{samples ? "Sample rating" : `${summary.count} review${summary.count == 1 ? "" : "s"}`}</span>
              </span>
            </TiltCard>
            <Link href="/reviews" className="btn-3d btn-gold">Write a review</Link>
          </div>
        </SectionTitle>
        {samples && (
          <p className="mb-2 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
            These are sample reviews to show the layout. They will be replaced automatically by real customer reviews.
          </p>
        )}
      </div>

      <div className="scroll-mask py-6">
        <div className="scroll-row gap-6" style={{ ["--scroll-duration" as string]: `${Math.max(45, reviews.length * 9)}s` }}>
          {doubled.map((review, i) => (
            <div key={`${review.id}-${i}`} className="w-[22rem] shrink-0" aria-hidden={i >= reviews.length}>
              <ReviewCard review={review} clamp />
            </div>
          ))}
        </div>
      </div>
      <div className="text-center">
        <Link href="/reviews" className="text-sm font-semibold text-blue hover:underline">Read all reviews →</Link>
      </div>
    </section>
  );
}
