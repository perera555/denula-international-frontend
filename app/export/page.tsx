import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import DivisionServices from "@/components/DivisionServices";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { divisionBySlug } from "@/lib/company";
import { imageUrl, label, price } from "@/lib/format";
import type { Gem } from "@/lib/types";

export const metadata: Metadata = { title: "Export" };

const division = divisionBySlug("export");

const DETAILS: Record<string, string> = {
  "All kinds of gems": "We are exporters of every variety and all kinds of gems, including natural Ceylon sapphires.",
  "Worldwide network": "Our exporting has reached a network of buyers around the world.",
  "Certified & insured shipping": "Stones travel with certificates, export documents and insurance.",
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
          meta={[gem.colour, gem.treatment].filter((v): v is string => !!v)}
          priceText={price(gem.pricingMode, gem.price, gem.currency)}
          href={enquireHref("EXPORT", `Gem export: ${gem.name} (${gem.sku})`, "GEM_ITEM", gem.id)}
        />
      ))}
    </Grid>
  );
}

export default function ExportPage() {
  return (
    <>
      <PageHeader image="export" eyebrow="Export" title={<>Gems for <span className="text-metal">the world</span></>} intro="We are exporters of any variety and all kinds of gems. Our exporting has reached a network around the world.">
        <Link href={enquireHref("EXPORT", "Gem export enquiry")} className="btn-3d btn-gold">Buyer enquiry</Link>
        <Link href="/appointments?division=EXPORT" className="btn-3d">Book a viewing</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Section className="mt-20">
        <SectionTitle eyebrow="Available for export" title="Gems" />
        <Suspense fallback={<GridSkeleton />}>
          <Gems />
        </Suspense>
      </Section>
    </>
  );
}
