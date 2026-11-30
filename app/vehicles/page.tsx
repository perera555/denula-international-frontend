import type { Metadata } from "next";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { imageUrl, label, price } from "@/lib/format";
import type { Vehicle } from "@/lib/types";

export const metadata: Metadata = { title: "Vehicles & Spare Parts" };

async function Vehicles({ kind }: { kind: "vehicles" | "parts" }) {
  const { data, ok } = await getList<Vehicle>(`/api/vehicles?pageSize=24&kind=${kind}`);
  if (data.length == 0) return <EmptyState what={kind == "parts" ? "spare parts" : "vehicles"} ok={ok} />;
  return (
    <Grid>
      {data.map((vehicle) => (
        <ListingCard
          key={vehicle.id}
          image={imageUrl(vehicle.images[0])}
          badge={label(vehicle.listingType)}
          title={vehicle.title}
          subtitle={[vehicle.make, vehicle.model, vehicle.year].filter(Boolean).join(" ")}
          body={vehicle.description}
          meta={[
            vehicle.mileageKm != null ? `${vehicle.mileageKm.toLocaleString()} km` : null,
            vehicle.fuelType,
            vehicle.transmission,
          ].filter((v): v is string => !!v)}
          priceText={price(vehicle.pricingMode, vehicle.price, vehicle.currency)}
          href={enquireHref("VEHICLES", `Vehicle: ${vehicle.title} (${vehicle.sku})`, "VEHICLE_LISTING", vehicle.id)}
        />
      ))}
    </Grid>
  );
}

export default function VehiclesPage() {
  return (
    <>
      <PageHeader image="vehicles"
        eyebrow="Vehicles division"
        title={<>Built to <span className="text-metal">move you</span></>}
        intro="New and reconditioned vehicles, heavy machinery and genuine spare parts — imported, inspected and delivered."
      />
      <Section>
        <h2 className="mb-8 text-3xl font-semibold text-navy">Vehicles &amp; machinery</h2>
        <Suspense fallback={<GridSkeleton />}>
          <Vehicles kind="vehicles" />
        </Suspense>
      </Section>
      <Section className="mt-24">
        <h2 className="mb-8 text-3xl font-semibold text-navy">Spare parts</h2>
        <Suspense fallback={<GridSkeleton />}>
          <Vehicles kind="parts" />
        </Suspense>
      </Section>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
