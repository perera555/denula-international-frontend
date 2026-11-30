import { cacheLife } from "next/cache";

const BACKEND_URL = (process.env.BACKEND_URL ?? "http://localhost:3100").replace(/\/$/, "");

// Denula's start date. Records created before it are not shown anywhere on
// the website, so data from another company sharing a database (Gazelle Key
// Travels) never appears. With Denula's own database this changes nothing.
export const DENULA_SINCE = "2026-11-30";

const isDenula = (item: unknown) => {
  const created = (item as { createdAt?: unknown })?.createdAt;
  return typeof created != "string" || created >= DENULA_SINCE;
};

export type Pagination = {
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
};

export type ListResult<T> = { data: T[]; pagination?: Pagination; ok: boolean };

// Any public JSON body from the backend (cached a few minutes), or null
export async function getJson<T>(path: string): Promise<T | null> {
  "use cache";
  cacheLife("minutes");
  try {
    const response = await fetch(`${BACKEND_URL}${path}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

// Public catalogue data (published listings only). Cached for a few minutes
// so pages render fast; if the backend is unreachable the page still renders
// with an empty state instead of crashing.
export async function getList<T>(path: string): Promise<ListResult<T>> {
  "use cache";
  cacheLife("minutes");
  try {
    const response = await fetch(`${BACKEND_URL}${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      return { data: [], ok: false };
    }
    const body = await response.json();
    return { data: ((body.data ?? []) as T[]).filter(isDenula), pagination: body.pagination, ok: true };
  } catch {
    return { data: [], ok: false };
  }
}
