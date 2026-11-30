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
import type { Gem } from "@/lib/types";

export const metadata: Metadata = { title: "Gems & Jewellery" };

const division = divisionBySlug("gems");

const DETAILS: Record<string, string> = {
  "Gem mining": "Licensed gem pits in Sri Lanka's gem belt, worked by our own teams.",
  "Gem dealing": "Rough and cut sapphires, rubies and rare stones bought and sold with full disclosure.",
  "Gem export": "Certified stones shipped worldwide with export licence, insurance and paperwork.",
  "Gem import": "Rough and cut stones sourced from Africa and Asia for cutting and resale.",
};

async function Gems() {
  const { data, ok } = await getList<Gem>("/api/gems?pageSize=24");
  if (data.length == 0) return <EmptyState what="gems" ok={ok} />;
  return (
    <Grid>
      {data.map((gem) => (
        <ListingCard
          key={gem.id}
          image={imageUrl(gem.images[0])}
          badge={gem.availability == "AVAILABLE" ? gem.category : label(gem.availability)}
          title={gem.name}
          subtitle={[gem.weight ? `${Number(gem.weight)} ${gem.weightUnit}` : null, gem.origin].filter(Boolean).join(" · ")}
          body={gem.description}
          meta={[gem.colour, gem.treatment, label(gem.itemType)].filter((v): v is string => !!v)}
          priceText={price(gem.pricingMode, gem.price, gem.currency)}
          href={enquireHref("GEMS", `Gem: ${gem.name} (${gem.sku})`, "GEM_ITEM", gem.id)}
        />
      ))}
    </Grid>
  );
}

export default function GemsPage() {
  return (
    <>
      <PageHeader image="gems" eyebrow={division.title} title={<>From the mine to <span className="text-metal">the world</span></>} intro={division.text}>
        <Link href="/appointments?division=GEMS" className="btn-3d btn-gold">Book a viewing</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Section className="mt-20">
        <SectionTitle eyebrow="Available now" title="Gems & jewellery" />
        <Suspense fallback={<GridSkeleton />}>
          <Gems />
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
