"use client";

import { useEffect, useState } from "react";
import { LEGAL_META } from "@/lib/legal-meta";

// The current year for the copyright line. Pages are pre-built, so it starts
// with the year of the legal documents and updates in the visitor's browser.
export default function CurrentYear() {
  const [year, setYear] = useState(LEGAL_META.lastUpdated.slice(0, 4));
  useEffect(() => setYear(String(new Date().getFullYear())), []);
  return <span>{year}</span>;
}
