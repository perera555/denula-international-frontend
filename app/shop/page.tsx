import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PointsNote from "@/components/PointsNote";
import GridSkeleton from "@/components/Skeleton";
import { EmptyState, Grid, ListingCard, PageHeader, Section, SectionTitle, enquireHref } from "@/components/ui";
import { getJson } from "@/lib/api";
import { imageUrl, label, price } from "@/lib/format";
import type { ShopItem } from "@/lib/types";

export const metadata: Metadata = { title: "Shop" };

type Catalogue = { data: ShopItem[]; categories: { name: string; count: number }[] };

async function Products() {
  const result = await getJson<Catalogue>("/api/shop/catalogue?pageSize=48");
  const items = result?.data ?? [];
  if (items.length == 0) return <EmptyState what="shop products" ok={result != null} />;
  return (
    <>
      {result && result.categories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {result.categories.map((c) => (
            <span key={c.name} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm">
              {c.name} <span className="text-slate-400">({c.count})</span>
            </span>
          ))}
        </div>
      )}
      <Grid>
        {items.map((item) => (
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
    </>
  );
}

export default function ShopPage() {
  return (
    <>
      <PageHeader image="shop" eyebrow="Shop" title={<>Shop with <span className="text-metal">Denula</span></>} intro="Vehicles, spare parts, gems and imported goods - order online or ask our team.">
        <Link href={enquireHref("IMPORT", "Shop order")} className="btn-3d btn-gold">Ask about an item</Link>
      </PageHeader>
      <PointsNote what="Shopping with Denula" />
      <Section>
        <SectionTitle eyebrow="Available now" title="Products" />
        <Suspense fallback={<GridSkeleton />}>
          <Products />
        </Suspense>
      </Section>
    </>
  );
}
