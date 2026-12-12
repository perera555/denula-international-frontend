import { cacheLife } from "next/cache";
import { COMPANY_LEGAL } from "./company";
import { LICENCES, type Licence } from "./compliance";
import { LEGAL_META, docMeta, legalDoc, type Block, type LegalDoc, type LegalSection } from "./legal";

// Legal content that management edits in the admin portal
// (Admin -> Legal & compliance). It is kept in the backend's site content:
//   legal.company          company details (registration number, TIN ...)
//   legal.doc.<slug>       the published version of a legal document
//   legal.licences.public  verified licences chosen for the website
// Only PUBLISHED blocks are visible here. When nothing is published, or the
// backend cannot be reached, the built-in text in lib/legal.ts is shown.

async function fetchContent(key: string): Promise<Record<string, unknown> | null> {
  "use cache";
  cacheLife("minutes");
  const backend = (process.env.BACKEND_URL ?? "http://localhost:3200").replace(/\/$/, "");
  try {
    const response = await fetch(`${backend}/api/content/${key}`, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) return null;
    const body = await response.json();
    const data = body?.data;
    return data?.status == "PUBLISHED" && data.body && typeof data.body == "object" ? data.body : null;
  } catch {
    return null;
  }
}

const text = (value: unknown) => (typeof value == "string" && value.trim() ? value.trim() : null);
const isoDate = (value: unknown) => (typeof value == "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null);

// ── Company details ─────────────────────────────────────────────────
export type CompanyLegal = typeof COMPANY_LEGAL;

export const COMPANY_FIELDS = [
  "registeredName",
  "registrationNumber",
  "registeredAddress",
  "operatingAddress",
  "telephone",
  "officialEmail",
  "supportEmail",
  "privacyContact",
  "taxIdentificationNumber",
  "vatRegistrationNumber",
] as const;

export async function getCompanyLegal(): Promise<CompanyLegal> {
  const body = await fetchContent("legal.company");
  if (!body) return COMPANY_LEGAL;
  const merged: CompanyLegal = { ...COMPANY_LEGAL };
  for (const field of COMPANY_FIELDS) {
    const value = text(body[field]);
    if (value) (merged as Record<string, unknown>)[field] = value;
  }
  return merged;
}

// ── Documents ───────────────────────────────────────────────────────
// Admins edit a section as plain text: paragraphs are separated by a blank
// line and lines starting with "- " become a bulleted list.
export function textToBlocks(value: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of value.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    let paragraph: string[] = [];
    let list: string[] = [];
    const flushParagraph = () => {
      if (paragraph.length) blocks.push(paragraph.join(" "));
      paragraph = [];
    };
    const flushList = () => {
      if (list.length) blocks.push({ list });
      list = [];
    };
    for (const raw of chunk.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (/^[-•]\s+/.test(line)) {
        flushParagraph();
        list.push(line.replace(/^[-•]\s+/, ""));
      } else {
        flushList();
        paragraph.push(line);
      }
    }
    flushParagraph();
    flushList();
  }
  return blocks;
}

export function blocksToText(blocks: Block[]): string {
  return blocks.map((block) => (typeof block == "string" ? block : block.list.map((item) => `- ${item}`).join("\n"))).join("\n\n");
}

function parseSections(value: unknown): LegalSection[] | null {
  if (!Array.isArray(value)) return null;
  const sections: LegalSection[] = [];
  for (const item of value) {
    if (!item || typeof item != "object") continue;
    const section = item as Record<string, unknown>;
    const heading = text(section.heading);
    const body = typeof section.text == "string" ? section.text : "";
    if (!heading) continue;
    sections.push({ heading, blocks: textToBlocks(body), approval: text(section.approval) ?? undefined });
  }
  return sections.length ? sections : null;
}

export type LiveDoc = LegalDoc & {
  version: string;
  lastUpdated: string;
  effective: string | null;
  status: "Draft" | "Approved";
};

// The document as the website should show it right now.
export async function getLiveDoc(slug: string): Promise<LiveDoc | null> {
  const base = legalDoc(slug);
  if (!base) return null;
  const meta = docMeta(base);
  const fallback: LiveDoc = { ...base, ...meta, status: LEGAL_META.status as LiveDoc["status"] };

  const body = await fetchContent(`legal.doc.${slug}`);
  const sections = parseSections(body?.sections);
  if (!body || !sections) return fallback;

  return {
    ...base,
    title: text(body.title) ?? base.title,
    summary: text(body.summary) ?? base.summary,
    sections,
    version: text(body.version) ?? meta.version,
    lastUpdated: isoDate(body.lastUpdated) ?? meta.lastUpdated,
    effective: isoDate(body.effective),
    // Only a document management has marked as approved loses the draft notice.
    status: body.approved === true ? "Approved" : "Draft",
  };
}

// ── Licences ────────────────────────────────────────────────────────
export async function getLicences(): Promise<Licence[]> {
  const items = (await fetchContent("legal.licences.public"))?.items;
  if (!Array.isArray(items)) return LICENCES;
  const licences: Licence[] = [];
  for (const item of items) {
    if (!item || typeof item != "object") continue;
    const l = item as Record<string, unknown>;
    const name = text(l.name);
    const verifiedOn = isoDate(l.verifiedOn);
    if (!name || !verifiedOn) continue; // never show an unverified licence
    licences.push({
      name,
      authority: text(l.authority) ?? "",
      number: text(l.number) ?? "",
      country: text(l.country) ?? "Sri Lanka",
      issued: isoDate(l.issued),
      expires: isoDate(l.expires),
      verifiedOn,
    });
  }
  return licences;
}
