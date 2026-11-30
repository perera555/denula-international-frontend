import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import DivisionServices from "@/components/DivisionServices";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { divisionBySlug } from "@/lib/company";
import { imageUrl, label, price } from "@/lib/format";
import type { Vehicle } from "@/lib/types";

export const metadata: Metadata = { title: "Vehicles & Heavy Machinery" };

const division = divisionBySlug("vehicles");

const DETAILS: Record<string, string> = {
  "Brand new vehicles": "Cars, SUVs, vans and lorries ordered new from the manufacturer or agent.",
  "Used vehicles": "Inspected, reconditioned vehicles from Japan, the UK and local owners.",
  "Spare parts": "Genuine and quality aftermarket parts for cars, lorries and machinery.",
  "Heavy machines": "Excavators, loaders, rollers and graders for sale or import to order.",
};

const SECTIONS = [
  { type: "NEW_VEHICLE", title: "Brand new vehicles" },
  { type: "USED_VEHICLE", title: "Used vehicles" },
  { type: "SPARE_PART", title: "Spare parts" },
  { type: "HEAVY_MACHINERY", title: "Heavy machines" },
];

async function Listings({ type, title }: { type: string; title: string }) {
  const { data, ok } = await getList<Vehicle>(`/api/vehicles?pageSize=6&listingType=${type}`);
  return (
    <Section className="mt-20">
      <SectionTitle eyebrow="Vehicles & heavy machinery" title={title}>
        <Link href={enquireHref("VEHICLES", `${title} enquiry`)} className="btn-ghost">Ask for one →</Link>
      </SectionTitle>
      {data.length == 0 ? (
        <EmptyState what={title.toLowerCase()} ok={ok} />
      ) : (
        <Grid>
          {data.map((vehicle) => (
            <ListingCard
              key={vehicle.id}
              image={imageUrl(vehicle.images[0])}
              badge={label(vehicle.listingType)}
              title={vehicle.title}
              subtitle={[vehicle.make, vehicle.model, vehicle.year].filter(Boolean).join(" ")}
              body={vehicle.description}
              meta={[vehicle.mileageKm != null ? `${vehicle.mileageKm.toLocaleString()} km` : null, vehicle.fuelType, vehicle.transmission].filter(
                (v): v is string => !!v,
              )}
              priceText={price(vehicle.pricingMode, vehicle.price, vehicle.currency)}
              href={enquireHref("VEHICLES", `Vehicle: ${vehicle.title} (${vehicle.sku})`, "VEHICLE_LISTING", vehicle.id)}
            />
          ))}
        </Grid>
      )}
    </Section>
  );
}

export default function VehiclesPage() {
  return (
    <>
      <PageHeader image="vehicles" eyebrow={division.title} title={<>Built to <span className="text-metal">move you</span></>} intro={division.text}>
        <Link href="/appointments?division=VEHICLES" className="btn-3d btn-gold">Book a meeting</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      {SECTIONS.map((section) => (
        <Suspense key={section.type} fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
          <Listings type={section.type} title={section.title} />
        </Suspense>
      ))}
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
