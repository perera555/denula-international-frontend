import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-deep">Error 404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist or has moved.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-3d btn-gold">Home</Link>
        <Link href="/help" className="btn-3d">Help Centre</Link>
        <Link href="/legal" className="rounded-xl px-4 py-2 font-semibold text-blue hover:bg-sky">Legal documents</Link>
      </div>
    </div>
  );
}
