import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalBlocks } from "@/components/LegalText";
import PrintButton from "@/components/PrintButton";
import { SITE_URL } from "@/lib/company";
import { LEGAL_DOCS } from "@/lib/legal";
import { getCompanyLegal, getLiveDoc } from "@/lib/legal-live";

export function generateStaticParams() {
  return LEGAL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const [doc, company] = await Promise.all([getLiveDoc((await params).slug), getCompanyLegal()]);
  if (!doc) return {};
  return {
    title: doc.title,
    description: `${doc.summary} ${company.registeredName}.`,
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function LegalDocPage({ params }: PageProps<"/legal/[slug]">) {
  const [doc, company] = await Promise.all([getLiveDoc((await params).slug), getCompanyLegal()]);
  if (!doc) notFound();
  const meta = doc;
  const related = LEGAL_DOCS.filter((d) => d.group == doc.group && d.slug != doc.slug);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Legal & Compliance", item: `${SITE_URL}/legal` },
      { "@type": "ListItem", position: 3, name: doc.title, item: `${SITE_URL}/legal/${doc.slug}` },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-5 pb-10 pt-10 print:max-w-none print:p-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500 print:hidden">
        <Link href="/" className="hover:text-blue">Home</Link> <span aria-hidden>/</span>{" "}
        <Link href="/legal" className="hover:text-blue">Legal &amp; Compliance</Link> <span aria-hidden>/</span>{" "}
        <span className="text-slate-700">{doc.title}</span>
      </nav>

      <header className="border-b-2 border-gold/70 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-deep">{company.registeredName}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-navy md:text-5xl">{doc.title}</h1>
        <p className="mt-3 text-lg text-slate-600">{doc.summary}</p>

        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
            <dt className="text-xs uppercase tracking-wider text-slate-500">Version</dt>
            <dd className="font-semibold text-navy">{meta.version}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
            <dt className="text-xs uppercase tracking-wider text-slate-500">Last updated</dt>
            <dd className="font-semibold text-navy">{formatDate(meta.lastUpdated)}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
            <dt className="text-xs uppercase tracking-wider text-slate-500">Effective date</dt>
            <dd className="font-semibold text-navy">{meta.effective ? formatDate(meta.effective) : "On approval"}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
            <dt className="text-xs uppercase tracking-wider text-slate-500">Status</dt>
            <dd className={`font-semibold ${doc.status == "Draft" ? "text-amber-700" : "text-emerald-700"}`}>{doc.status}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <PrintButton />
          <Link href="/legal" className="text-sm font-semibold text-blue hover:underline print:hidden">All legal documents</Link>
        </div>
      </header>

      {doc.status == "Draft" && (
        <div role="note" className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Draft for review.</strong> This document has not yet been approved by Denula International&apos;s management and legal
          advisers. Sections marked &quot;Requires management approval&quot; and text highlighted in yellow are proposals or missing details,
          not confirmed company practice.
        </div>
      )}

      <div className="mt-8 space-y-9">
        {doc.sections.map((section, i) => (
          <section key={section.heading} aria-labelledby={`s${i}`} className="break-inside-avoid-page space-y-3">
            <h2 id={`s${i}`} className="flex flex-wrap items-center gap-3 font-display text-2xl font-semibold text-navy">
              <span>
                {i + 1}. {section.heading}
              </span>
              {section.approval && (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 print:border print:border-amber-700">
                  Requires management approval
                </span>
              )}
            </h2>
            {section.approval && <p className="text-sm italic text-amber-800">Note for approval: {section.approval}</p>}
            <LegalBlocks blocks={section.blocks} />
          </section>
        ))}
      </div>

      <footer className="mt-12 border-t border-slate-200 pt-5 text-xs text-slate-500">
        {company.registeredName} · {doc.title} · Version {meta.version} · Last updated {formatDate(meta.lastUpdated)} ·{" "}
        {SITE_URL.replace(/^https?:\/\//, "")}/legal/{doc.slug}
      </footer>

      {related.length > 0 && (
        <aside className="mt-12 print:hidden">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-deep">Related documents</h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((d) => (
              <li key={d.slug}>
                <Link href={`/legal/${d.slug}`} className="inline-block rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-navy ring-1 ring-slate-200 hover:ring-gold">
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
