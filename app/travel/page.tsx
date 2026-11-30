import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { imageUrl, price } from "@/lib/format";
import type { Hotel, Tour } from "@/lib/types";

export const metadata: Metadata = { title: "Travel & Tours" };

async function Tours() {
  const { data, ok } = await getList<Tour>("/api/travel/tours?pageSize=24");
  if (data.length == 0) return <EmptyState what="tours" ok={ok} />;
  return (
    <Grid>
      {data.map((tour) => (
        <ListingCard
          key={tour.id}
          image={imageUrl(tour.images[0])}
          badge={tour.tourType == "INBOUND" ? "Sri Lanka" : "Outbound"}
          title={tour.title}
          subtitle={`${tour.country ?? tour.destination} · ${tour.durationDays} days`}
          body={tour.summary}
          meta={tour.inclusions.slice(0, 3)}
          priceText={price(tour.pricingMode, tour.price, tour.currency)}
          href={enquireHref("TRAVEL", `Tour: ${tour.title}`, "TOUR_PACKAGE", tour.id)}
        />
      ))}
    </Grid>
  );
}

async function Hotels() {
  const { data } = await getList<Hotel>("/api/travel/hotels?pageSize=9");
  if (data.length == 0) return null;
  return (
    <Section className="mt-24">
      <h2 className="mb-8 text-3xl font-semibold text-navy">Hand-picked hotels</h2>
      <Grid>
        {data.map((hotel) => (
          <ListingCard
            key={hotel.id}
            image={imageUrl(hotel.images[0])}
            badge={hotel.starRating ? "★".repeat(hotel.starRating) : undefined}
            title={hotel.name}
            subtitle={`${hotel.city}, ${hotel.country}`}
            body={hotel.summary}
            meta={hotel.facilities.slice(0, 3)}
            priceText={hotel.pricingMode == "FIXED" ? `From ${price("FIXED", hotel.price, hotel.currency)}` : "Price on request"}
            href={enquireHref("TRAVEL", `Hotel: ${hotel.name}`, "HOTEL", hotel.id)}
          />
        ))}
      </Grid>
    </Section>
  );
}

export default function TravelPage() {
  return (
    <>
      <PageHeader image="travel"
        eyebrow="Travel division"
        title={<>Journeys crafted <span className="text-metal">end to end</span></>}
        intro="Holiday packages abroad and across Sri Lanka, hotels, air tickets, travel insurance and visa assistance — all handled by one team."
      >
        <Link href={enquireHref("TRAVEL", "Air ticket request")} className="btn-3d">Request air tickets</Link>
        <Link href={enquireHref("TRAVEL", "Visa assistance")} className="btn-3d btn-gold">Visa assistance</Link>
      </PageHeader>
      <Section>
        <h2 className="mb-8 text-3xl font-semibold text-navy">Tour packages</h2>
        <Suspense fallback={<GridSkeleton />}>
          <Tours />
        </Suspense>
      </Section>
      <Suspense fallback={null}>
        <Hotels />
      </Suspense>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
