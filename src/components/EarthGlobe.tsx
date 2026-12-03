"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe, { type Arc, type Marker } from "cobe";

const FRISCO: [number, number] = [33.15, -96.82];

const texas: Marker[] = [
  { location: FRISCO, size: 0.075, id: "frisco", color: [0.75, 0.95, 1] },
  { location: [32.78, -96.8], size: 0.03 }, // Dallas
  { location: [30.27, -97.74], size: 0.028 }, // Austin
  { location: [29.76, -95.37], size: 0.03 }, // Houston
  { location: [29.42, -98.49], size: 0.025 }, // San Antonio
  { location: [31.76, -106.49], size: 0.02 }, // El Paso
];

// Client regions: the US, Canada and Europe.
const reach: { to: [number, number]; offset: number }[] = [
  { to: [43.65, -79.38], offset: 0 }, // Toronto
  { to: [40.71, -74.0], offset: 0.33 }, // New York
  { to: [51.5, -0.12], offset: 0.66 }, // London
  { to: [37.77, -122.42], offset: 0.15 }, // San Francisco
];

const reachMarkers: Marker[] = reach.map((r) => ({ location: r.to, size: 0.022, color: [0.75, 0.65, 1] }));

const toRad = (d: number) => (d * Math.PI) / 180;
const PHI0 = Math.PI - (toRad(FRISCO[1]) - Math.PI / 2);

export default function EarthGlobe() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const box = wrap.current!;
    let size = box.clientWidth;
    let raf = 0;
    let visible = true;
    const pointer = { x: 0, tx: 0 };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const globe = createGlobe(el, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi: PHI0,
      theta: 0.22,
      dark: 1,
      diffuse: 1.4,
      scale: 1,
      mapSamples: 24000,
      mapBrightness: 7.5,
      mapBaseBrightness: 0.04,
      baseColor: [0.2, 0.24, 0.55],
      markerColor: [0.45, 0.88, 1],
      glowColor: [0.38, 0.34, 0.95],
      markers: [...texas, ...reachMarkers],
      arcs: [],
      arcColor: [0.62, 0.72, 1],
      arcWidth: 0.6,
      arcHeight: 0.25,
      markerElevation: 0.01,
    });

    const onResize = () => {
      size = box.clientWidth;
      globe.update({ width: size * dpr, height: size * dpr });
    };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 0.35;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) raf = requestAnimationFrame(frame);
    });

    let anchor: HTMLElement | null = null;
    const start = performance.now();

    function frame(now: number) {
      if (!visible) return;
      const t = (now - start) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      const sway = reduce ? 0 : Math.sin(t * 0.25) * 0.18;
      const arcs: Arc[] = reach.map((r) => {
        const p = reduce ? 1 : ((t * 0.22 + r.offset) % 1.4) / 1.4;
        return { from: FRISCO, to: r.to, progress: [Math.max(0, p * 1.4 - 0.35), Math.min(1, p * 1.4)] as [number, number] };
      });
      const pulse = 0.065 + Math.sin(t * 3) * 0.015;
      globe.update({
        phi: PHI0 + sway + pointer.x,
        arcs,
        markers: [{ ...texas[0], size: pulse }, ...texas.slice(1), ...reachMarkers],
      });

      // pin the shining Texas tag to cobe's anchor for the Frisco marker
      anchor ??= box.querySelector<HTMLElement>('div[style*="--cobe-frisco"]');
      if (anchor && tag.current) {
        tag.current.style.left = anchor.style.left;
        tag.current.style.top = anchor.style.top;
      }
      raf = requestAnimationFrame(frame);
    }

    io.observe(box);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    const fadeIn = setTimeout(() => setReady(true), 120);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeIn);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      globe.destroy();
    };
  }, []);

  return (
    <div ref={wrap} className="relative aspect-square w-full">
      <canvas
        ref={canvas}
        className="h-full w-full transition-opacity duration-[2s]"
        style={{ opacity: ready ? 1 : 0, contain: "layout paint size" }}
      />

      {/* Texas shine */}
      <div ref={tag} className="pointer-events-none absolute" style={{ left: "50%", top: "30%" }}>
        <span className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_6px_rgba(103,232,249,0.95),0_0_60px_20px_rgba(124,108,255,0.55)]" />
        <span className="texas-ring absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/70" />
        <span className="texas-ring absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/60" style={{ animationDelay: "-1.2s" }} />
        <span className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(103,232,249,0.28),transparent_65%)]" />
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center">
          <span className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-cyan/35 bg-[#060920]/85 px-4 py-2 text-[0.78rem] text-ink shadow-[0_10px_40px_-6px_rgba(103,232,249,0.55)] backdrop-blur-md">
            <span className="live-dot" />
            <span className="font-[family-name:var(--font-display)] font-medium tracking-[0.22em] text-gradient">TEXAS</span>
            <span className="text-soft">Frisco · Home base</span>
          </span>
          <span className="h-9 w-px bg-[linear-gradient(180deg,rgba(103,232,249,0.9),transparent)]" />
        </div>
      </div>
    </div>
  );
}
