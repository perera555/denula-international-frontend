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
import type { Gem, Vehicle } from "@/lib/types";

export const metadata: Metadata = { title: "Import" };

const division = divisionBySlug("import");

const DETAILS: Record<string, string> = {
  "All kinds of automobiles": "Brand new and used cars, SUVs, vans, lorries and heavy vehicles imported, distributed and sold.",
  "Automobile spare parts": "Genuine and quality spare parts for all kinds of vehicles and machinery.",
  "Varieties of gems": "Gems from many countries, imported for our customers in Sri Lanka.",
};

async function Vehicles({ kind, title }: { kind: "vehicles" | "parts"; title: string }) {
  const { data, ok } = await getList<Vehicle>(`/api/vehicles?pageSize=6&kind=${kind}`);
  return (
    <Section className="mt-20">
      <SectionTitle eyebrow="Import" title={title}>
        <Link href={enquireHref("IMPORT", `${title} enquiry`)} className="btn-ghost">Ask for one →</Link>
      </SectionTitle>
      {data.length == 0 ? (
        <EmptyState what={title.toLowerCase()} ok={ok} />
      ) : (
        <Grid>
          {data.map((v) => (
            <ListingCard
              key={v.id}
              image={imageUrl(v.images[0])}
              badge={label(v.listingType)}
              title={v.title}
              subtitle={[v.make, v.model, v.year].filter(Boolean).join(" ")}
              body={v.description}
              meta={[v.mileageKm != null ? `${v.mileageKm.toLocaleString()} km` : null, v.fuelType, v.transmission].filter((x): x is string => !!x)}
              priceText={price(v.pricingMode, v.price, v.currency)}
              href={enquireHref("IMPORT", `${v.title} (${v.sku})`, "VEHICLE_LISTING", v.id)}
            />
          ))}
        </Grid>
      )}
    </Section>
  );
}

async function Gems() {
  const { data, ok } = await getList<Gem>("/api/gems?pageSize=6");
  return (
    <Section className="mt-20">
      <SectionTitle eyebrow="Import" title="Gems" />
      {data.length == 0 ? (
        <EmptyState what="gems" ok={ok} />
      ) : (
        <Grid>
          {data.map((gem) => (
            <ListingCard
              key={gem.id}
              image={imageUrl(gem.images[0])}
              badge={gem.category}
              title={gem.name}
              subtitle={[gem.weight ? `${Number(gem.weight)} ${gem.weightUnit}` : null, gem.origin].filter(Boolean).join(" · ")}
              body={gem.description}
              priceText={price(gem.pricingMode, gem.price, gem.currency)}
              href={enquireHref("IMPORT", `Gem: ${gem.name} (${gem.sku})`, "GEM_ITEM", gem.id)}
            />
          ))}
        </Grid>
      )}
    </Section>
  );
}

export default function ImportPage() {
  return (
    <>
      <PageHeader image="import" eyebrow="Import" title={<>A leading <span className="text-metal">importer</span></>} intro={`We are a leading company from which customers can buy imported items: ${division.services.join(", ").toLowerCase()}.`}>
        <Link href={enquireHref("IMPORT", "Import enquiry")} className="btn-3d btn-gold">Send an enquiry</Link>
        <Link href="/appointments?division=IMPORT" className="btn-3d">Book a meeting</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <Vehicles kind="vehicles" title="Automobiles" />
      </Suspense>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <Vehicles kind="parts" title="Automobile spare parts" />
      </Suspense>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <Gems />
      </Suspense>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
