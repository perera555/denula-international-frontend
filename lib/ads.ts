import { cacheLife } from "next/cache";
import { AD_KEYS, DEFAULT_ADS, type InlineAd, type SlideAd, type TopbarAd } from "./ad-defaults";

export type { InlineAd, SlideAd, TopbarAd } from "./ad-defaults";

// Ads live in the backend's site content (GET/PUT /api/content/{key}).
// Admins edit them at /admin -> Ads & banners. Until an admin publishes
// their own, the defaults are shown.
async function getContent(key: string): Promise<Record<string, unknown> | null> {
  "use cache";
  cacheLife("minutes");
  const backend = (process.env.BACKEND_URL ?? "http://localhost:3100").replace(/\/$/, "");
  try {
    const response = await fetch(`${backend}/api/content/${key}`, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) return null;
    const body = await response.json();
    return body?.data?.body ?? null;
  } catch {
    return null;
  }
}

export async function getTopbarAd(): Promise<TopbarAd> {
  const body = await getContent(AD_KEYS.topbar);
  return body && typeof body.text == "string" ? (body as TopbarAd) : DEFAULT_ADS.topbar;
}

export async function getSlideAds(): Promise<SlideAd[]> {
  const items = (await getContent(AD_KEYS.slides))?.items;
  return Array.isArray(items) && items.length > 0 ? (items as SlideAd[]) : DEFAULT_ADS.slides;
}

export async function getInlineAds(): Promise<InlineAd[]> {
  const items = (await getContent(AD_KEYS.inline))?.items;
  return Array.isArray(items) && items.length > 0 ? (items as InlineAd[]) : DEFAULT_ADS.inline;
}
