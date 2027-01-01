import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import DivisionServices from "@/components/DivisionServices";
import PointsNote from "@/components/PointsNote";
import GridSkeleton from "@/components/Skeleton";
import VisaNotice from "@/components/VisaNotice";
import { EmptyState, Grid, ListingCard, PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { divisionBySlug } from "@/lib/company";
import { imageUrl, price } from "@/lib/format";
import type { Tour } from "@/lib/types";

export const metadata: Metadata = { title: "Inbound / Outbound Tours" };

const division = divisionBySlug("tours");

const DETAILS: Record<string, string> = {
  "Outbound tours": "Holiday packages from Sri Lanka to destinations around the world.",
  "Inbound tours": "Tours of Sri Lanka for visitors - culture, hill country, beaches and wildlife.",
  "Tailor-made packages": "Packages made to your requirements: dates, budget, hotels and places you want to see.",
};

async function Tours({ type, title }: { type: "OUTBOUND" | "INBOUND"; title: string }) {
  const { data, ok } = await getList<Tour>(`/api/travel/tours?pageSize=12&tourType=${type}`);
  return (
    <Section className="mt-20">
      <SectionTitle eyebrow="Holiday packages" title={title} />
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

export default function ToursPage() {
  return (
    <>
      <PageHeader
        image="tours"
        eyebrow="Inbound / Outbound Tours"
        title={<>Holidays <span className="text-metal">made for you</span></>}
        intro="We are organisers of all kinds of inbound and outbound holiday packages. Choose one of our arranged packages, or let us make a tailor-made package to your requirements."
      >
        <Link href={enquireHref("TRAVEL", "Tailor-made holiday package")} className="btn-3d btn-gold">Request a tailor-made tour</Link>
        <Link href="/appointments?division=TRAVEL" className="btn-3d">Book a meeting</Link>
      </PageHeader>
      <PointsNote what="Every ticket and tour" />
      <Section>
        <DivisionServices division={division} details={DETAILS} />
        <VisaNotice className="mt-8" />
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
