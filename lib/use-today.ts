"use client";

import { useSyncExternalStore } from "react";

// Checks every minute, so a page left open changes by itself at midnight
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

// ?day=2027-05-19 on the address shows the home page as it will look that day
function today() {
  const preview = new URLSearchParams(window.location.search).get("day");
  if (preview && /^\d{4}-\d{2}-\d{2}$/.test(preview) && !Number.isNaN(Date.parse(preview))) return preview;
  // en-CA writes dates as yyyy-mm-dd
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

// Today's date in Sri Lanka (yyyy-mm-dd). Null while the page is pre-built,
// because the build does not know which day a visitor will come.
export const useToday = () => useSyncExternalStore(subscribe, today, () => null);
