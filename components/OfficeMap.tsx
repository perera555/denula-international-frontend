import { COMPANY } from "@/lib/company";

const query = encodeURIComponent("147/B Welivita, Kaduwela, Sri Lanka");

// Google Map of the head office (embed needs no API key), on a tilted 3D panel
export default function OfficeMap() {
  return (
    <div style={{ perspective: "1600px" }}>
      <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_50px_90px_-45px_rgba(11,27,63,0.7)] [transform:rotateX(4deg)] lg:grid-cols-[1fr_1.6fr]">
        <div className="relative bg-navy p-8 text-white md:p-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/30 blur-3xl" />
          <p className="relative text-xs font-bold uppercase tracking-[0.3em] text-gold">Head office</p>
          <h2 className="relative mt-3 text-3xl font-semibold">Visit us in Kaduwela</h2>
          <p className="relative mt-5 text-lg text-white/85">📍 {COMPANY.address}</p>
          <p className="relative mt-3 text-white/70">🕘 Monday – Saturday, 9:00 am – 5:00 pm</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noreferrer" className="btn-3d btn-gold">
              Get directions
            </a>
            <a href="/appointments" className="rounded-xl border border-white/25 px-5 py-3 font-semibold hover:bg-white/10">
              Book a visit
            </a>
          </div>
        </div>
        <iframe
          title="Denula International head office map"
          src={`https://www.google.com/maps?q=${query}&z=15&output=embed`}
          className="h-[360px] w-full border-0 lg:h-full lg:min-h-[380px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
