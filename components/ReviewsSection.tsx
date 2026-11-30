import Link from "next/link";
import ReviewCard from "./ReviewCard";
import TiltCard from "./TiltCard";
import { Section, SectionTitle } from "./ui";
import { getDenulaReviews } from "@/lib/reviews";

// Home page: rating summary + the latest Denula reviews (samples until real ones exist)
export default async function ReviewsSection() {
  const { reviews, summary, samples } = await getDenulaReviews(6);

  return (
    <Section className="mt-28">
      <SectionTitle eyebrow="Customer reviews" title={<>What our customers <span className="text-gradient">say</span></>}>
        <Link href="/reviews" className="btn-ghost">All reviews →</Link>
      </SectionTitle>
      {samples && (
        <p className="mb-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          These are sample reviews to show the layout. They will be replaced automatically by real customer reviews.
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        <TiltCard className="h-fit bg-gradient-to-br from-navy via-blue to-violet-700 p-8 text-center text-white">
          <p className="pop font-display text-7xl font-bold">{summary.average ?? "–"}</p>
          <p className="pop-sm mt-2 text-3xl tracking-wider text-gold">{"★".repeat(Math.round(summary.average ?? 0))}</p>
          <p className="pop-sm mt-2 text-sm text-white/75">
            {samples ? "Sample rating" : `Based on ${summary.count} review${summary.count == 1 ? "" : "s"}`}
          </p>
          <Link href="/reviews" className="pop-sm btn-3d btn-gold mt-6 !px-4 !py-2 text-sm">Write a review</Link>
        </TiltCard>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} clamp />
          ))}
        </div>
      </div>
    </Section>
  );
}
