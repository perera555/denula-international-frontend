import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import DivisionServices from "@/components/DivisionServices";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { divisionBySlug } from "@/lib/company";
import { imageUrl, price } from "@/lib/format";
import type { Tour } from "@/lib/types";

export const metadata: Metadata = { title: "Travels" };

const division = divisionBySlug("travel");

const DETAILS: Record<string, string> = {
  Visa: "Tourist, business, work and student visas — we prepare and check every document.",
  "Air tickets": "Best fares on all major airlines, one-way, return and multi-city.",
  "Outbound tours": "Holiday packages from Sri Lanka to Dubai, Maldives, Thailand, India and more.",
  "Inbound tours": "Tours of Sri Lanka for overseas visitors — culture, hill country, beaches and wildlife.",
};

async function Tours({ type, title }: { type: "OUTBOUND" | "INBOUND"; title: string }) {
  const { data, ok } = await getList<Tour>(`/api/travel/tours?pageSize=12&tourType=${type}`);
  return (
    <Section className="mt-20">
      <SectionTitle eyebrow="Travels" title={title} />
      {data.length == 0 ? (
        <EmptyState what={title.toLowerCase()} ok={ok} />
      ) : (
        <Grid>
          {data.map((tour) => (
            <ListingCard
              key={tour.id}
              image={imageUrl(tour.images[0])}
              badge={`${tour.durationDays} days`}
              title={tour.title}
              subtitle={tour.country ?? tour.destination}
              body={tour.summary}
              meta={tour.inclusions.slice(0, 3)}
              priceText={price(tour.pricingMode, tour.price, tour.currency)}
              href={enquireHref("TRAVEL", `Tour: ${tour.title}`, "TOUR_PACKAGE", tour.id)}
            />
          ))}
        </Grid>
      )}
    </Section>
  );
}

export default function TravelPage() {
  return (
    <>
      <PageHeader image="travel" eyebrow={division.title} title={<>Journeys crafted <span className="text-metal">end to end</span></>} intro={division.text}>
        <Link href={enquireHref("TRAVEL", "Visa")} className="btn-3d">Visa help</Link>
        <Link href={enquireHref("TRAVEL", "Air tickets")} className="btn-3d btn-gold">Request air tickets</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <Tours type="OUTBOUND" title="Outbound tours" />
      </Suspense>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <Tours type="INBOUND" title="Inbound tours of Sri Lanka" />
      </Suspense>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
