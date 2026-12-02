import Link from "next/link";
import { SectionTitle } from "./ui";
import { GALLERY_ALBUMS, getGalleryPhotos } from "@/lib/gallery";

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=70`;

// shown until the admin adds real gallery photos
const PLACEHOLDERS = [
  { src: unsplash("photo-1503376780353-7e6692767b70"), title: "Import - vehicles" },
  { src: unsplash("photo-1605100804763-247f67b3557e"), title: "Export - gems" },
  { src: unsplash("photo-1541888946425-d81bb19240f5"), title: "Construction" },
  { src: unsplash("photo-1507525428034-b723cf961d3e"), title: "Tours" },
  { src: unsplash("photo-1600596542815-ffad4c1539a9"), title: "Real estate" },
  { src: unsplash("photo-1580901368919-7738efb0f87e"), title: "Transport service" },
  { src: unsplash("photo-1494412574643-ff11b0a5c1c3"), title: "Import - shipping" },
];

type Tile = { key: string; src: string; title: string; tag?: string };

function Row({ tiles, reverse, seconds }: { tiles: Tile[]; reverse?: boolean; seconds: number }) {
  // rendered twice so the loop is seamless
  const doubled = [...tiles, ...tiles];
  return (
    <div className="scroll-mask py-3">
      <div className={`scroll-row gap-5 ${reverse ? "reverse" : ""}`} style={{ ["--scroll-duration" as string]: `${seconds}s` }}>
        {doubled.map((tile, i) => (
          <figure
            key={`${tile.key}-${i}`}
            aria-hidden={i >= tiles.length}
            className="group relative h-56 w-80 shrink-0 overflow-hidden rounded-3xl shadow-[0_18px_40px_-20px_rgba(11,27,63,0.6)] transition duration-500 hover:-translate-y-2 hover:[transform:perspective(800px)_rotateY(-6deg)_translateY(-8px)] md:h-64 md:w-96"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={tile.src} alt={tile.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 pt-10 text-white">
              {tile.tag && <span className="mb-1 inline-block rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">{tile.tag}</span>}
              <p className="font-semibold">{tile.title}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function RowHeading({ icon, title, text, href }: { icon: string; title: string; text: string; href: string }) {
  return (
    <div className="mx-auto mt-6 flex max-w-7xl flex-wrap items-end justify-between gap-3 px-6">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-xl shadow-[0_5px_0_#d4a03a]">{icon}</span>
        <div>
          <h3 className="text-xl font-semibold text-navy">{title}</h3>
          <p className="text-sm text-slate-500">{text}</p>
        </div>
      </div>
      <Link href={href} className="text-sm font-semibold text-blue hover:underline">See all →</Link>
    </div>
  );
}

// Home page: two moving rows of photos - customers above, staff below
export default async function PhotoMarquee() {
  const [customers, staff] = await Promise.all([getGalleryPhotos(GALLERY_ALBUMS.customers, 12), getGalleryPhotos(GALLERY_ALBUMS.staff, 12)]);
  const toTiles = (photos: typeof customers, tag: string): Tile[] => photos.map((p) => ({ key: p.id, src: p.src, title: p.title, tag }));
  let top = toTiles(customers, "Customers abroad");
  let bottom = toTiles(staff, "Staff abroad");
  const sample = PLACEHOLDERS.map((p, i) => ({ key: `ph-${i}`, ...p }));
  if (top.length == 0 && bottom.length == 0) {
    top = sample;
    bottom = [...sample].reverse();
  } else {
    if (top.length < 4) top = [...top, ...sample].slice(0, Math.max(top.length, 6));
    if (bottom.length < 4) bottom = [...bottom, ...[...sample].reverse()].slice(0, Math.max(bottom.length, 6));
  }

  return (
    <section className="mt-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Gallery" title={<>Around the world <span className="text-gradient">with Denula</span></>}>
          <Link href="/gallery" className="btn-ghost">Full gallery →</Link>
        </SectionTitle>
      </div>
      <RowHeading icon="🌍" title="Our customers abroad" text="Trips and holidays our customers enjoyed with Denula" href="/gallery#customers" />
      <Row tiles={top} seconds={Math.max(40, top.length * 7)} />
      <RowHeading icon="🧳" title="Our staff abroad" text="Our team on business trips, exhibitions and events overseas" href="/gallery#staff" />
      <Row tiles={bottom} reverse seconds={Math.max(45, bottom.length * 8)} />
    </section>
  );
}
