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
import type { Vehicle } from "@/lib/types";

export const metadata: Metadata = { title: "Import" };

const division = divisionBySlug("import");

const DETAILS: Record<string, string> = {
  "Power & hand tools": "Drills, grinders, saws, compressors and hand tools from trusted brands.",
  "Spare parts": "Vehicle and machinery spare parts imported to order or from stock.",
  "Electrical items": "Cables, switches, lighting, motors and household electrical goods.",
};

type TradeProduct = {
  id: string;
  sku: string;
  name: string;
  description: string;
  origin: string | null;
  unit: string;
  pricingMode: string;
  price: string | null;
  currency: string | null;
  images: string[];
};

async function Products({ category, title }: { category: string; title: string }) {
  const { data, ok } = await getList<TradeProduct>(`/api/trade/products?pageSize=6&direction=IMPORT&category=${category}`);
  return (
    <Section className="mt-20">
      <SectionTitle eyebrow="Import" title={title} />
      {data.length == 0 ? (
        <EmptyState what={title.toLowerCase()} ok={ok} />
      ) : (
        <Grid>
          {data.map((product) => (
            <ListingCard
              key={product.id}
              image={imageUrl(product.images[0])}
              badge={title}
              title={product.name}
              subtitle={product.origin ? `Made in ${product.origin}` : undefined}
              body={product.description}
              priceText={price(product.pricingMode, product.price, product.currency)}
              href={enquireHref("IMPORT", `Import: ${product.name} (${product.sku})`, "TRADE_PRODUCT", product.id)}
            />
          ))}
        </Grid>
      )}
    </Section>
  );
}

async function SpareParts() {
  const { data, ok } = await getList<Vehicle>("/api/vehicles?pageSize=6&listingType=SPARE_PART");
  return (
    <Section className="mt-20">
      <SectionTitle eyebrow="Import" title="Spare parts" />
      {data.length == 0 ? (
        <EmptyState what="spare parts" ok={ok} />
      ) : (
        <Grid>
          {data.map((part) => (
            <ListingCard
              key={part.id}
              image={imageUrl(part.images[0])}
              badge="Spare part"
              title={part.title}
              subtitle={[part.make, part.model].filter(Boolean).join(" ")}
              body={part.description}
              priceText={price(part.pricingMode, part.price, part.currency)}
              href={enquireHref("IMPORT", `Spare part: ${part.title} (${part.sku})`, "VEHICLE_LISTING", part.id)}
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
      <PageHeader image="import" eyebrow={division.title} title={<>Quality goods, <span className="text-metal">imported direct</span></>} intro={division.text}>
        <Link href={enquireHref("IMPORT", "Bulk import quotation")} className="btn-3d btn-gold">Request a quotation</Link>
      </PageHeader>
      <Section>
        <DivisionServices division={division} details={DETAILS} />
      </Section>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <Products category="POWER_HAND_TOOLS" title="Power & hand tools" />
      </Suspense>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <SpareParts />
      </Suspense>
      <Suspense fallback={<Section className="mt-20"><GridSkeleton /></Section>}>
        <Products category="ELECTRICAL_ITEMS" title="Electrical items" />
      </Suspense>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
