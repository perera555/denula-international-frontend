import { DENULA_SINCE, getJson, getList } from "./api";
import type { Story } from "./types";

// Only Denula's own reviews and stories (see DENULA_SINCE in lib/api.ts)
const DENULA_LAUNCH = DENULA_SINCE;

export type Review = {
  id: string;
  division: string;
  rating: number;
  title: string | null;
  body: string;
  createdAt: string;
  author: string;
  photo: string | null;
  country: string | null;
  sample?: boolean;
};

export type ReviewSummary = { average: number | null; count: number; stars: { stars: number; count: number }[] };

// Clearly marked as samples on the page; replaced automatically once real
// Denula reviews exist.
const SAMPLE_REVIEWS: Review[] = [
  { id: "s1", division: "VEHICLES", rating: 5, title: "Smooth vehicle import", body: "Sample review: the team found the exact model we wanted and handled shipping, clearing and registration for us.", createdAt: "2026-12-01", author: "Sample customer", photo: null, country: "Sri Lanka", sample: true },
  { id: "s2", division: "GEMS", rating: 5, title: "Beautiful sapphire", body: "Sample review: clear explanation of the stone's origin and treatment, with a lab certificate. Very professional.", createdAt: "2026-12-01", author: "Sample customer", photo: null, country: "Sri Lanka", sample: true },
  { id: "s3", division: "TRAVEL", rating: 5, title: "Visa and tickets sorted", body: "Sample review: they prepared every document for our visa and found good air fares. Friendly and quick.", createdAt: "2026-12-01", author: "Sample customer", photo: null, country: "Sri Lanka", sample: true },
  { id: "s4", division: "REAL_ESTATE", rating: 4, title: "Clear deeds, easy plan", body: "Sample review: the land block had clear title and the instalment plan made it easy to buy.", createdAt: "2026-12-01", author: "Sample customer", photo: null, country: "Sri Lanka", sample: true },
  { id: "s5", division: "CONSTRUCTION", rating: 5, title: "Road finished on time", body: "Sample review: the road works were completed to plan with daily supervision on site.", createdAt: "2026-12-01", author: "Sample customer", photo: null, country: "Sri Lanka", sample: true },
  { id: "s6", division: "IMPORT", rating: 5, title: "Quality power tools", body: "Sample review: genuine brands at good prices, and the spare parts arrived quickly.", createdAt: "2026-12-01", author: "Sample customer", photo: null, country: "Sri Lanka", sample: true },
];

function summarise(reviews: Review[]): ReviewSummary {
  const count = reviews.length;
  const average = count ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / count) * 10) / 10 : null;
  return { average, count, stars: [5, 4, 3, 2, 1].map((stars) => ({ stars, count: reviews.filter((r) => r.rating == stars).length })) };
}

export async function getDenulaReviews(limit: number): Promise<{ reviews: Review[]; summary: ReviewSummary; samples: boolean }> {
  const result = await getJson<{ data: Review[] }>("/api/reviews?pageSize=100&sort=newest");
  const real = (result?.data ?? []).filter((r) => r.createdAt >= DENULA_LAUNCH);
  const list = real.length > 0 ? real : SAMPLE_REVIEWS;
  return { reviews: list.slice(0, limit), summary: summarise(list), samples: real.length == 0 };
}

export async function getDenulaStories(): Promise<Story[]> {
  const { data } = await getList<Story & { publishedAt?: string | null; createdAt?: string }>("/api/success-stories?pageSize=60");
  return data.filter((s) => (s.publishedAt ?? s.createdAt ?? "") >= DENULA_LAUNCH);
}
