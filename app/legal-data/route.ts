import { COMPANY_LEGAL } from "@/lib/company";
import { REQUIREMENTS } from "@/lib/compliance";
import { LEGAL_DOCS, LEGAL_GROUPS, LEGAL_META, docMeta } from "@/lib/legal";
import { blocksToText } from "@/lib/legal-live";

// The built-in (default) legal text, for the admin portal's
// "Legal & compliance" editor to start from. Everything here is already
// public on the website; it is only the same text in an editable form.
export async function GET() {
  const docs = LEGAL_DOCS.map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    group: doc.group,
    summary: doc.summary,
    ...docMeta(doc),
    sections: doc.sections.map((s) => ({ heading: s.heading, text: blocksToText(s.blocks), approval: s.approval ?? "" })),
  }));

  return Response.json(
    { meta: LEGAL_META, groups: LEGAL_GROUPS, company: COMPANY_LEGAL, requirements: REQUIREMENTS, docs },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "X-Robots-Tag": "noindex",
      },
    },
  );
}
