"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

function Fallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="floaty h-40 w-40 rotate-45 rounded-3xl bg-gradient-to-br from-gold/50 to-sky shadow-[0_30px_80px_-20px_rgba(245,197,107,0.6)]" />
    </div>
  );
}

// WebGL only runs in the browser; show a glowing placeholder while it loads.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: Fallback });

// Devices without WebGL throw inside the canvas - show the placeholder
// instead of letting the error take down the whole page.
class WebGLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error("3D hero could not start - showing the placeholder instead:", error);
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

export default function Hero3D() {
  return (
    <WebGLBoundary>
      <HeroScene />
    </WebGLBoundary>
  );
}
