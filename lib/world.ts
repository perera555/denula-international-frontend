import { cacheLife } from "next/cache";

export type City = { name: string; country: string; timeZone: string; lat: number; lon: number; home?: boolean };

// Head office first, then the places our travel, gem and import partners are.
export const CITIES: City[] = [
  { name: "Colombo", country: "Sri Lanka", timeZone: "Asia/Colombo", lat: 6.93, lon: 79.86, home: true },
  { name: "Dubai", country: "UAE", timeZone: "Asia/Dubai", lat: 25.2, lon: 55.27 },
  { name: "Malé", country: "Maldives", timeZone: "Indian/Maldives", lat: 4.18, lon: 73.51 },
  { name: "Bangkok", country: "Thailand", timeZone: "Asia/Bangkok", lat: 13.75, lon: 100.5 },
  { name: "Tokyo", country: "Japan", timeZone: "Asia/Tokyo", lat: 35.68, lon: 139.69 },
  { name: "Sydney", country: "Australia", timeZone: "Australia/Sydney", lat: -33.87, lon: 151.21 },
  { name: "London", country: "UK", timeZone: "Europe/London", lat: 51.51, lon: -0.13 },
  { name: "New York", country: "USA", timeZone: "America/New_York", lat: 40.71, lon: -74.01 },
];

export type Weather = { temperature: number; code: number } | null;

// Current temperature and weather for every city (Open-Meteo, free, no key),
// cached for a few minutes. Returns nulls if the service can't be reached.
export async function getWeather(): Promise<Weather[]> {
  "use cache";
  cacheLife("minutes");
  try {
    const lat = CITIES.map((c) => c.lat).join(",");
    const lon = CITIES.map((c) => c.lon).join(",");
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`,
      { signal: AbortSignal.timeout(6000) },
    );
    if (!response.ok) return CITIES.map(() => null);
    const body = await response.json();
    const list = Array.isArray(body) ? body : [body];
    return CITIES.map((_, i) => {
      const current = list[i]?.current;
      return current ? { temperature: Math.round(current.temperature_2m), code: current.weather_code } : null;
    });
  } catch {
    return CITIES.map(() => null);
  }
}

// WMO weather codes -> icon + words
export function describeWeather(code: number) {
  if (code == 0) return { icon: "☀️", text: "Clear" };
  if (code <= 2) return { icon: "🌤️", text: "Partly cloudy" };
  if (code == 3) return { icon: "☁️", text: "Cloudy" };
  if (code <= 48) return { icon: "🌫️", text: "Fog" };
  if (code <= 57) return { icon: "🌦️", text: "Drizzle" };
  if (code <= 67) return { icon: "🌧️", text: "Rain" };
  if (code <= 77) return { icon: "❄️", text: "Snow" };
  if (code <= 82) return { icon: "🌧️", text: "Showers" };
  if (code <= 86) return { icon: "🌨️", text: "Snow showers" };
  return { icon: "⛈️", text: "Thunderstorm" };
}
