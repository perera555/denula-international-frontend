import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import countries from "world-atlas/countries-110m.json";
import { CITIES, describeWeather, getWeather } from "@/lib/world";
import WorldClocks from "./WorldClocks";

const WIDTH = 960;
const HEIGHT = 470;

// Country outlines are drawn once on the server as SVG paths.
const projection = geoEquirectangular().scale(153).translate([WIDTH / 2, HEIGHT / 2 + 40]);
const path = geoPath(projection);
const topology = countries as unknown as Topology<{ countries: GeometryCollection }>;
const land = feature(topology, topology.objects.countries);
const COUNTRY_PATHS = land.features.map((f) => path(f) ?? "");
const home = CITIES[0];
const [homeX, homeY] = projection([home.lon, home.lat])!;

// World map with Denula's connections, plus world time and today's weather per city
export default async function WorldMap() {
  const weather = await getWeather();
  const cities = CITIES.map((city, i) => {
    const [x, y] = projection([city.lon, city.lat])!;
    const w = weather[i];
    return { ...city, x, y, weather: w ? { temperature: w.temperature, ...describeWeather(w.code) } : null };
  });

  return (
    <div style={{ perspective: "2000px" }}>
      <div className="relative overflow-hidden rounded-[2rem] bg-navy p-4 shadow-[0_60px_100px_-50px_rgba(11,27,63,0.9)] [transform:rotateX(8deg)] md:p-8">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue/30 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />

        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="relative w-full" role="img" aria-label="World map of Denula's connections">
          <defs>
            <linearGradient id="arc" x1="0" x2="1">
              <stop offset="0" stopColor="#d4a03a" />
              <stop offset="1" stopColor="#6f9bff" />
            </linearGradient>
          </defs>
          <g fill="#1d3a78" stroke="#2c4f99" strokeWidth="0.5">
            {COUNTRY_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {/* arcs from the head office to each partner city */}
          {cities.slice(1).map((c) => {
            const midX = (homeX + c.x) / 2;
            const midY = Math.min(homeY, c.y) - Math.abs(homeX - c.x) * 0.25 - 20;
            return (
              <path
                key={c.name}
                d={`M${homeX},${homeY} Q${midX},${midY} ${c.x},${c.y}`}
                fill="none"
                stroke="url(#arc)"
                strokeWidth="1.6"
                strokeDasharray="5 5"
                opacity="0.85"
              >
                <animate attributeName="stroke-dashoffset" from="40" to="0" dur="2.5s" repeatCount="indefinite" />
              </path>
            );
          })}
          {cities.map((c) => (
            <g key={c.name} transform={`translate(${c.x},${c.y})`}>
              <circle r={c.home ? 14 : 9} fill={c.home ? "#d4a03a" : "#6f9bff"} opacity="0.25">
                <animate attributeName="r" values={c.home ? "8;18;8" : "5;12;5"} dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle r={c.home ? 5 : 3.5} fill={c.home ? "#f3cd7a" : "#ffffff"} />
              <text y={-10} textAnchor="middle" fontSize={c.home ? 13 : 11} fontWeight={600} fill="#ffffff">
                {c.name}
              </text>
            </g>
          ))}
        </svg>

        <WorldClocks cities={cities.map(({ name, country, timeZone, home, weather }) => ({ name, country, timeZone, home, weather }))} />
      </div>
    </div>
  );
}
