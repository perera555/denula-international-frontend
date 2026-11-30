import type { Metadata } from "next";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { imageUrl, label, price } from "@/lib/format";
import type { Gem } from "@/lib/types";

export const metadata: Metadata = { title: "Gems & Jewellery" };

async function Gems() {
  const { data, ok } = await getList<Gem>("/api/gems?pageSize=30");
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
      <PageHeader image="gems"
        eyebrow="Gems & jewellery"
        title={<>The brilliance of <span className="text-metal">Ceylon</span></>}
        intro="Natural sapphires, rubies and rare stones with full treatment disclosure, plus handcrafted jewellery made to order."
      />
      <Section>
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
