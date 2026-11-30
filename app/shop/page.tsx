import type { Metadata } from "next";
import { Suspense } from "react";
import { InlineAds } from "@/components/Ads";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, enquireHref } from "@/components/ui";
import { getList } from "@/lib/api";
import { imageUrl, label, price } from "@/lib/format";
import type { ShopItem } from "@/lib/types";

export const metadata: Metadata = { title: "Shop — Import & Export" };

type TradeProduct = {
  id: string;
  sku: string;
  direction: "IMPORT" | "EXPORT";
  category: string;
  name: string;
  description: string;
  origin: string | null;
  unit: string;
  pricingMode: string;
  price: string | null;
  currency: string | null;
  images: string[];
};

async function Shop() {
  const { data, ok } = await getList<ShopItem>("/api/shop/catalogue?pageSize=24");
  if (data.length == 0) return <EmptyState what="shop products" ok={ok} />;
  return (
    <Grid>
      {data.map((item) => (
        <ListingCard
          key={`${item.itemType}-${item.itemId}`}
          image={imageUrl(item.image)}
          badge={item.discountPercent > 0 ? `−${item.discountPercent}%` : item.category}
          title={item.name}
          subtitle={item.brand ?? label(item.kind)}
          body={item.summary ?? undefined}
          priceText={price("FIXED", item.price, item.currency)}
          href={enquireHref("IMPORT", `Order: ${item.name} (${item.sku})`, item.itemType, item.itemId)}
        />
      ))}
    </Grid>
  );
}

async function Trade() {
  const { data } = await getList<TradeProduct>("/api/trade/products?pageSize=12&direction=EXPORT");
  if (data.length == 0) return null;
  return (
    <Section className="mt-24">
      <h2 className="mb-2 text-3xl font-semibold text-navy">Export products</h2>
      <p className="mb-8 text-slate-600">Bulk supply of Sri Lankan produce and goods for buyers worldwide.</p>
      <Grid>
        {data.map((product) => (
          <ListingCard
            key={product.id}
            image={imageUrl(product.images[0])}
            badge={label(product.category)}
            title={product.name}
            subtitle={product.origin ?? undefined}
            body={product.description}
            priceText={price(product.pricingMode, product.price, product.currency)}
            href={enquireHref("EXPORT", `Export: ${product.name} (${product.sku})`, "TRADE_PRODUCT", product.id)}
          />
        ))}
      </Grid>
    </Section>
  );
}

export default function ShopPage() {
  return (
    <>
      <PageHeader image="shop"
        eyebrow="Import & export"
        title={<>Trade without <span className="text-metal">borders</span></>}
        intro="Shop imported goods online, or source Sri Lankan products in bulk — we handle sourcing, permits and shipping."
      />
      <Section>
        <Suspense fallback={<GridSkeleton />}>
          <Shop />
        </Suspense>
      </Section>
      <Suspense fallback={null}>
        <Trade />
      </Suspense>
      <Section className="mt-24">
        <Suspense fallback={null}>
          <InlineAds />
        </Suspense>
      </Section>
    </>
  );
}
