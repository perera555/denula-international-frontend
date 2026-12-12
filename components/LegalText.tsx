import type { Block } from "@/lib/legal";

// Shows "[To be confirmed: ...]" and "To be provided by management" as a
// clear yellow marker, so draft gaps are never mistaken for real facts.
const SPLIT = /(\[To be confirmed:[^\]]*\]|To be provided by management)/;
const IS_PLACEHOLDER = /^(\[To be confirmed:[^\]]*\]|To be provided by management)$/;

export function Marked({ text }: { text: string }) {
  const parts = text.split(SPLIT);
  return (
    <>
      {parts.map((part, i) =>
        IS_PLACEHOLDER.test(part) ? (
          <mark key={i} className="rounded bg-amber-100 px-1 text-amber-900 print:bg-transparent print:underline">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function LegalBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) =>
        typeof block == "string" ? (
          <p key={i} className="leading-relaxed text-slate-700">
            <Marked text={block} />
          </p>
        ) : (
          <ul key={i} className="list-disc space-y-1.5 pl-6 text-slate-700 marker:text-gold-deep">
            {block.list.map((item) => (
              <li key={item} className="leading-relaxed">
                <Marked text={item} />
              </li>
            ))}
          </ul>
        ),
      )}
    </>
  );
}
