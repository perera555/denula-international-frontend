"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// <img> that shows `fallback` instead if the picture can't be loaded.
// The image may fail before React is ready to hear onError (server-rendered
// page), so it is also checked once on mount.
export default function SafeImage({ src, alt, className, fallback }: { src: string; alt: string; className?: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth == 0) setFailed(true);
  }, [src]);

  if (failed) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
