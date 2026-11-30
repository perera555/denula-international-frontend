import type { Metadata } from "next";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { date, imageUrl, label, price } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export const metadata: Metadata = { title: "Events & Rentals" };

type RentalItem = {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  unit: string;
  pricePerDay: string;
  currency: string;
  images: string[];
};

async function Events() {
  const { data, ok } = await getList<EventItem>("/api/events?pageSize=24");
  if (data.length == 0) return <EmptyState what="upcoming events" ok={ok} />;
  return (
    <Grid>
      {data.map((event) => (
        <ListingCard
          key={event.id}
          image={imageUrl(event.images[0])}
          badge={label(event.eventType)}
          title={event.name}
          subtitle={`${date(event.startDate)} · ${event.venue}${event.city ? `, ${event.city}` : ""}`}
          body={event.description}
          meta={[
            event.registrationOpen ? "Registration open" : "Registration closed",
            ...(event.seatsLeft != null ? [`${event.seatsLeft} seats left`] : []),
          ]}
          priceText={event.fee == null ? "Free" : price("FIXED", event.fee, event.currency)}
          href={enquireHref("EVENTS", `Event: ${event.name}`, "EVENT", event.id)}
        />
      ))}
    </Grid>
  );
}

async function Rentals() {
  const { data } = await getList<RentalItem>("/api/rentals/items?pageSize=12");
  if (data.length == 0) return null;
  return (
    <Section className="mt-24">
      <h2 className="mb-8 text-3xl font-semibold text-navy">Event equipment for hire</h2>
      <Grid>
        {data.map((item) => (
          <ListingCard
            key={item.id}
            image={imageUrl(item.images[0])}
            badge={item.category}
            title={item.name}
            body={item.description}
            meta={item.highlights.slice(0, 3)}
            priceText={`${price("FIXED", item.pricePerDay, item.currency)} / ${item.unit} / day`}
            href={enquireHref("EVENTS", `Rental: ${item.name} (${item.sku})`, "RENTAL_ITEM", item.id)}
          />
        ))}
      </Grid>
    </Section>
  );
}

export default function EventsPage() {
  return (
    <>
      <PageHeader image="events"
        eyebrow="Events division"
        title={<>Moments that <span className="text-metal">move markets</span></>}
        intro="Trade shows, exhibitions, workshops, festivals and tournaments — plus tents, lighting and furniture to make your own event shine."
      />
      <Section>
        <h2 className="mb-8 text-3xl font-semibold text-navy">Upcoming events</h2>
        <Suspense fallback={<GridSkeleton />}>
          <Events />
        </Suspense>
      </Section>
      <Suspense fallback={null}>
        <Rentals />
      </Suspense>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
