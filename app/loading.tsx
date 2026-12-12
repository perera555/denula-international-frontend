// Shown straight away while the next page loads, so a click never looks ignored.
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="mx-auto flex min-h-[50vh] max-w-7xl flex-col items-center justify-center gap-4 px-6">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-gold/30 border-t-gold" aria-hidden />
      <p className="text-sm font-semibold text-slate-500">Loading…</p>
    </div>
  );
}
