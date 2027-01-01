import Link from "next/link";
import { Section } from "./ui";

// Reminder on the pages where people buy. The points themselves are added by the
// backend when a payment is confirmed (lib/membership.ts there).
export default function PointsNote({ what }: { what: string }) {
  return (
    <Section className="mb-10">
      <div className="glass flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
        <div>
          <p className="font-display text-lg font-semibold text-navy">🎁 {what} earns member points</p>
          <p className="mt-1 text-sm text-slate-600">
            Every Rs. 100 you pay gives you 1 point. Apply for a gift card at 7,500, 10,000 and 20,000 points.
          </p>
        </div>
        <Link href="/account" className="btn-ghost">See my card</Link>
      </div>
    </Section>
  );
}
