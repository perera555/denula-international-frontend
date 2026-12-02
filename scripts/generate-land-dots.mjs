// Pre-computes the dots for the 3D globe: points spread evenly over the
// sphere, kept only where there is land. Doing this in the browser takes
// seconds, so it is done once here and saved to lib/land-dots.json.
//
//   node scripts/generate-land-dots.mjs
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoContains } from "d3-geo";
import { merge } from "topojson-client";

const require = createRequire(import.meta.url);
const countries = require("world-atlas/countries-110m.json");

const COUNT = 9000;
const started = performance.now();
const land = merge(countries, countries.objects.countries.geometries);
const golden = Math.PI * (3 - Math.sqrt(5));
const dots = [];
for (let i = 0; i < COUNT; i++) {
  const y = 1 - (i / (COUNT - 1)) * 2;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = ((((golden * i * 180) / Math.PI) % 360) + 540) % 360 - 180;
  if (geoContains(land, [lon, lat])) dots.push([Math.round(lat * 100) / 100, Math.round(lon * 100) / 100]);
}
writeFileSync(new URL("../lib/land-dots.json", import.meta.url), JSON.stringify(dots));
console.log(`${dots.length} land dots of ${COUNT} in ${Math.round(performance.now() - started)} ms -> lib/land-dots.json`);
