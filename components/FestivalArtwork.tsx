import type { ReactNode } from "react";
import type { FestivalArt } from "@/lib/festivals";

// Drawn backgrounds for festival days (1600 x 900, cropped to fill the hero).
// The text sits on the left and the globe on the right, so the main motifs hang
// along the top and stand along the bottom.

const SKY: Record<FestivalArt, [string, string]> = {
  moon: ["#0a1640", "#3a4f9a"],
  lanterns: ["#1a1150", "#8a3f7d"],
  crescent: ["#04332f", "#12806b"],
  lamps: ["#2a0b3d", "#b0442a"],
  sun: ["#b3341f", "#f6b73c"],
  christmas: ["#06281f", "#14614a"],
  fireworks: ["#0b1036", "#4b2a86"],
  flag: ["#5a0f22", "#c9822b"],
  dawn: ["#2b2f63", "#e0a06a"],
};

// fixed, evenly scattered positions (never random, so every visitor sees the same)
const scatter = (count: number, height: number) =>
  Array.from({ length: count }, (_, i) => ({ x: (i * 619) % 1600, y: (i * 277) % height, r: 1 + (i % 3) }));

const Stars = ({ count = 90 }: { count?: number }) => (
  <g fill="#fff">
    {scatter(count, 620).map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={0.35 + (i % 4) * 0.15} />)}
  </g>
);

const Moon = () => (
  <g>
    <circle cx="1130" cy="230" r="230" fill="#fff3c9" opacity="0.1" />
    <circle cx="1130" cy="230" r="175" fill="#fff3c9" opacity="0.15" />
    <circle cx="1130" cy="230" r="130" fill="#fff6d8" />
    <g fill="#e8d9a8" opacity="0.6">
      <circle cx="1090" cy="195" r="24" />
      <circle cx="1165" cy="255" r="32" />
      <circle cx="1110" cy="290" r="14" />
    </g>
  </g>
);

const Lotus = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-70, 70, -45, 45, -22, 22, 0].map((angle, i) => (
      <path key={angle} d="M0 0C-34 -38 -26 -88 0 -116C26 -88 34 -38 0 0Z" transform={`rotate(${angle})`} fill={["#d9709f", "#d9709f", "#e88db5", "#e88db5", "#f4b3cf", "#f4b3cf", "#ffdbe9"][i]} />
    ))}
    <ellipse cx="0" cy="6" rx="105" ry="13" fill="#2f7d5b" />
  </g>
);

const Lantern = ({ x, y, color }: { x: number; y: number; color: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 -58V${-y}`} stroke="#ffe2a3" strokeWidth="2" />
    <circle r="105" fill={color} opacity="0.18" />
    <path d="M0 -58L50 -29V29L0 58L-50 29V-29Z" fill={color} />
    <path d="M0 -58L50 29H-50ZM0 58L50 -29H-50Z" fill="#fff" opacity="0.28" />
    {[-36, -12, 12, 36].map((dx) => <path key={dx} d={`M${dx} ${58 - Math.abs(dx) * 0.58}v62`} stroke={color} strokeWidth="7" />)}
  </g>
);

const Lamp = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="-55" r="95" fill="#ffc44d" opacity="0.2" />
    <path d="M0 -115C30 -72 24 -32 0 -26C-24 -32 -30 -72 0 -115Z" fill="#ffb02e" />
    <path d="M0 -84C14 -62 12 -38 0 -32C-12 -38 -14 -62 0 -84Z" fill="#fff3c0" />
    <path d="M-85 -26H85C74 26 38 42 0 42C-38 42 -74 26 -85 -26Z" fill="#c8612c" />
    <path d="M-85 -26H85L79 -8H-79Z" fill="#f0a04b" />
  </g>
);

const Burst = ({ x, y, r, color }: { x: number; y: number; r: number; color: string }) => (
  <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth="4" strokeLinecap="round" fill={color}>
    {Array.from({ length: 16 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 22.5})`}>
        <path d={`M0 ${-r * 0.25}V${-r * (i % 2 ? 0.7 : 0.92)}`} />
        <circle cy={-r * (i % 2 ? 0.82 : 1.05)} r="5" stroke="none" />
      </g>
    ))}
  </g>
);

const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-14" y="-10" width="28" height="50" fill="#6b4226" />
    <path d="M0 -300L75 -190H-75ZM0 -230L105 -100H-105ZM0 -150L135 0H-135Z" fill="#1f8a5b" />
    {[[-30, -200], [28, -205], [-55, -115], [10, -135], [60, -110], [-85, -18], [-20, -45], [45, -30], [95, -14]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="9" fill={["#ffd257", "#ff6b6b", "#9fd8ff"][i % 3]} />
    ))}
    <path d="M0 -338L10 -312L38 -311L16 -294L24 -267L0 -283L-24 -267L-16 -294L-38 -311L-10 -312Z" fill="#ffd257" />
  </g>
);

const SCENE: Record<FestivalArt, ReactNode> = {
  moon: (
    <>
      <Stars />
      <Moon />
      <path d="M0 800Q400 765 800 800T1600 800V900H0Z" fill="#10205a" />
      <Lotus x={830} y={845} s={0.9} />
      <Lotus x={1120} y={865} s={1.2} />
      <Lotus x={1440} y={845} />
    </>
  ),
  lanterns: (
    <>
      <Stars />
      <Moon />
      <Lantern x={740} y={130} color="#ff8a5c" />
      <Lantern x={920} y={215} color="#ffd257" />
      <Lantern x={1330} y={190} color="#ff7eb0" />
      <Lantern x={1490} y={290} color="#7fd6ff" />
      <Lotus x={1000} y={870} />
      <Lotus x={1360} y={870} s={1.2} />
    </>
  ),
  crescent: (
    <>
      <Stars />
      <path d="M1210 90A160 160 0 1 0 1300 350A130 130 0 1 1 1210 90Z" fill="#ffe7a8" />
      <path d="M1330 150L1342 182L1376 183L1349 204L1359 237L1330 218L1301 237L1311 204L1284 183L1318 182Z" fill="#ffe7a8" />
      {/* domes and minarets on the horizon */}
      <g fill="#032420">
        <path d="M0 850H1600V900H0Z" />
        <path d="M980 850V745C980 660 1075 640 1100 575C1125 640 1220 660 1220 745V850Z" />
        <path d="M860 850V785C860 740 912 730 925 695C938 730 990 740 990 785V850ZM1210 850V785C1210 740 1262 730 1275 695C1288 730 1340 740 1340 785V850Z" />
        <path d="M790 850V590L812 540L834 590V850ZM1366 850V590L1388 540L1410 590V850Z" />
      </g>
    </>
  ),
  lamps: (
    <>
      <Stars count={50} />
      {[700, 880, 1060, 1240, 1420, 1580].map((x, i) => <Lamp key={x} x={x} y={i % 2 ? 840 : 800} s={i % 2 ? 1 : 0.8} />)}
      {[760, 1000, 1240, 1480].map((x, i) => <Lamp key={x} x={x} y={i % 2 ? 190 : 140} s={0.45} />)}
    </>
  ),
  sun: (
    <>
      <g transform="translate(1130 300)">
        {Array.from({ length: 24 }, (_, i) => <path key={i} d="M-12 -190L0 -330L12 -190Z" transform={`rotate(${i * 15})`} fill="#ffe08a" opacity="0.75" />)}
        <circle r="165" fill="#fff0b3" />
        <circle r="135" fill="#ffd24d" />
      </g>
      <path d="M0 790Q500 700 900 780T1600 750V900H0Z" fill="#8a2c18" />
      {/* clay pot boiling over */}
      <g transform="translate(1130 800)">
        <path d="M-62 -95C-85 -140 -30 -165 0 -140C30 -165 85 -140 62 -95Z" fill="#fff8e6" />
        <path d="M-72 -95H72L60 -72C115 -42 100 55 0 55C-100 55 -115 -42 -60 -72Z" fill="#d8693a" />
        <path d="M-92 -14H92" stroke="#ffe08a" strokeWidth="9" strokeDasharray="14 10" />
      </g>
      <Lamp x={860} y={830} s={0.7} />
      <Lamp x={1400} y={830} s={0.7} />
    </>
  ),
  christmas: (
    <>
      <Stars count={130} />
      <path d="M0 810Q400 750 800 805T1600 780V900H0Z" fill="#eaf6ff" />
      <Tree x={800} y={790} s={0.75} />
      <Tree x={1130} y={815} s={1.5} />
      <Tree x={1450} y={800} s={0.95} />
    </>
  ),
  fireworks: (
    <>
      <Stars />
      <Burst x={800} y={190} r={120} color="#ffd257" />
      <Burst x={1120} y={250} r={190} color="#ff7eb0" />
      <Burst x={1430} y={180} r={140} color="#7fd6ff" />
      <Burst x={1330} y={560} r={110} color="#a6f0b4" />
      <Burst x={880} y={560} r={100} color="#ffb06b" />
    </>
  ),
  flag: (
    <>
      <path d="M0 640Q400 560 800 640T1600 600V700Q1200 740 800 740T0 740Z" fill="#f2b632" opacity="0.9" />
      <path d="M0 715Q400 635 800 715T1600 675V775Q1200 815 800 815T0 815Z" fill="#e0752d" opacity="0.9" />
      <path d="M0 790Q400 710 800 790T1600 750V900H0Z" fill="#12694f" opacity="0.95" />
      <Burst x={820} y={200} r={110} color="#ffe08a" />
      <Burst x={1160} y={230} r={170} color="#ffe08a" />
      <Burst x={1470} y={200} r={110} color="#ffe08a" />
    </>
  ),
  dawn: (
    <>
      <circle cx="1130" cy="640" r="420" fill="#ffe3b0" opacity="0.14" />
      <circle cx="1130" cy="640" r="290" fill="#ffe3b0" opacity="0.2" />
      <circle cx="1130" cy="640" r="170" fill="#fff0cf" opacity="0.9" />
      <path d="M0 780Q600 620 1130 640T1600 740V900H0Z" fill="#221f46" />
      <path d="M1120 480H1140V545H1190V565H1140V650H1120V565H1070V545H1120Z" fill="#221f46" />
    </>
  ),
};

export default function FestivalArtwork({ art }: { art: FestivalArt }) {
  const [top, bottom] = SKY[art];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="festival-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#festival-sky)" />
      {SCENE[art]}
    </svg>
  );
}
