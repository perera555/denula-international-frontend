import Link from "next/link";
import { getInlineAds, getSlideAds, getTopbarAd } from "@/lib/ads";
import AdSlider from "./AdSlider";
import TiltCard from "./TiltCard";

// Thin scrolling offer strip above the nav bar
export async function TopbarAd() {
  const ad = await getTopbarAd();
  return (
    <div className="relative z-[60] flex h-9 items-center overflow-hidden bg-navy text-xs text-white">
      <div className="flex min-w-0 flex-1 overflow-hidden">
        <div className="marquee flex shrink-0 gap-16 whitespace-nowrap pl-6">
          <span>{ad.text}</span>
          <span aria-hidden>{ad.text}</span>
          <span aria-hidden>{ad.text}</span>
          <span aria-hidden>{ad.text}</span>
        </div>
      </div>
      <Link href={ad.link} className="relative z-10 shrink-0 bg-gold px-4 py-2.5 font-semibold text-navy hover:bg-gold-soft">
        {ad.linkLabel} →
      </Link>
    </div>
  );
}

export async function AdBanner() {
  const slides = await getSlideAds();
  return <AdSlider slides={slides} />;
}

// Ad cards placed between sections
export async function InlineAds() {
  const ads = await getInlineAds();
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {ads.map((ad) => (
        <TiltCard key={ad.title} className="overflow-hidden" max={6}>
          <Link href={ad.link} className="flex h-full items-stretch">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ad.image} alt="" loading="lazy" className="pop-sm w-2/5 object-cover" />
            <div className="pop flex flex-1 flex-col justify-center p-6">
              <span className="w-fit rounded-full bg-gold-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-gold-deep">Sponsored</span>
              <h3 className="mt-2 text-xl font-semibold">{ad.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{ad.text}</p>
              <span className="mt-4 text-sm font-semibold text-blue">{ad.cta} →</span>
            </div>
          </Link>
        </TiltCard>
      ))}
    </div>
  );
}
