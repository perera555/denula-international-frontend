import type { Metadata } from "next";
import { Suspense } from "react";
import GridSkeleton from "@/components/Skeleton";
import TiltCard from "@/components/TiltCard";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { getList } from "@/lib/api";
import { DIVISIONS } from "@/lib/company";
import { date } from "@/lib/format";

export const metadata: Metadata = { title: "Gallery" };

type Photo = {
  id: string;
  division: string;
  title: string;
  caption: string | null;
  place: string | null;
  country: string | null;
  takenAt: string | null;
  takenYearOnly: boolean;
  videoUrl: string | null;
  sortOrder: number;
  src: string;
};

// Two separate galleries, from the albums the admin chooses for each photo:
//   customers - customer trips and company visits (TRIPS, COMPANY_VISIT)
//   staff     - staff trips and events (STAFF_TRIP)
const GALLERIES = [
  { key: "customers", eyebrow: "Customers abroad", title: "Our customers abroad", albums: "TRIPS,COMPANY_VISIT", empty: "Photos of our customers' trips and visits will appear here." },
  { key: "staff", eyebrow: "Staff abroad", title: "Our staff abroad", albums: "STAFF_TRIP", empty: "Photos of our team at work, on trips and at events will appear here." },
] as const;

const divisionShort = (value: string) => DIVISIONS.find((d) => d.division == value)?.short ?? "";

async function Gallery({ albums, empty }: { albums: string; empty: string }) {
  // the gallery API lists one division at a time, so ask for each service
  const lists = await Promise.all(DIVISIONS.map((d) => getList<Photo>(`/api/gallery?division=${d.division}&album=${albums}&pageSize=60`)));
  const photos = lists.flatMap((l) => l.data).sort((a, b) => a.sortOrder - b.sortOrder);
  if (photos.length == 0) {
    return (
      <div className="glass rounded-3xl p-10 text-center">
        <p className="text-4xl">📸</p>
        <p className="mt-3 text-sm text-slate-600">{empty}</p>
      </div>
    );
  }
  return (
    <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
      {photos.map((photo) => (
        <TiltCard key={photo.id} className="break-inside-avoid overflow-hidden" max={6}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.title} loading="lazy" className="pop-sm w-full object-cover" />
          <div className="pop p-5">
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold text-navy">{photo.title}</p>
              {divisionShort(photo.division) && (
                <span className="shrink-0 rounded-full bg-sky px-2.5 py-0.5 text-[11px] font-semibold text-blue">{divisionShort(photo.division)}</span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              {[photo.place, photo.country, photo.takenAt && (photo.takenYearOnly ? new Date(photo.takenAt).getFullYear() : date(photo.takenAt))].filter(Boolean).join(" · ")}
            </p>
            {photo.caption && <p className="mt-2 text-sm text-slate-600">{photo.caption}</p>}
            {photo.videoUrl && (
              <a href={photo.videoUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-blue hover:underline">▶ Watch video</a>
            )}
          </div>
        </TiltCard>
      ))}
    </div>
  );
}

export default function GalleryPage() {
  return (
    <>
      <PageHeader image="gallery" eyebrow="Gallery" title={<>Our work <span className="text-metal">in pictures</span></>} intro="Moments with our customers, and our team at work - across Denula International and its companies.">
        {GALLERIES.map((g) => (
          <a key={g.key} href={`#${g.key}`} className={g.key == "customers" ? "btn-3d btn-gold" : "btn-3d"}>
            {g.title}
          </a>
        ))}
      </PageHeader>
      {GALLERIES.map((g, i) => (
        <Section key={g.key} className={i > 0 ? "mt-24 scroll-mt-28" : "scroll-mt-28"}>
          <div id={g.key}>
            <SectionTitle eyebrow={g.eyebrow} title={g.title} />
            <Suspense fallback={<GridSkeleton />}>
              <Gallery albums={g.albums} empty={g.empty} />
            </Suspense>
          </div>
        </Section>
      ))}
    </>
  );
}
