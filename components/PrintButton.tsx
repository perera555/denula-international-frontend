"use client";

// Opens the browser's print dialog; choose "Save as PDF" to download.
// The print stylesheet (globals.css) hides the menu, footer and chat so the
// PDF contains only the document, exactly as published on the website.
export default function PrintButton({ label = "Print / Save as PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn-3d !px-4 !py-2 text-sm print:hidden">
      🖨️ {label}
    </button>
  );
}
