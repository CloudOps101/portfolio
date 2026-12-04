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
    // drag-to-rotate state: accumulated offsets plus inertia after release
    const drag = { active: false, id: -1, lastX: 0, lastY: 0, phi: 0, theta: 0, vPhi: 0, vTheta: 0, lastT: 0 };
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
      if (!drag.active || e.pointerId !== drag.id) return;
      const k = 3.2 / size; // one globe width ≈ half a turn
      const dx = (e.clientX - drag.lastX) * k;
      const dy = (e.clientY - drag.lastY) * k;
      const now = performance.now();
      const dt = Math.max(1, now - drag.lastT);
      drag.phi += dx;
      drag.theta = Math.max(-0.5, Math.min(0.6, drag.theta + dy * 0.6));
      drag.vPhi = (dx / dt) * 16;
      drag.vTheta = ((dy * 0.6) / dt) * 16;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.lastT = now;
    };
    const onDown = (e: PointerEvent) => {
      drag.active = true;
      drag.id = e.pointerId;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.lastT = performance.now();
      drag.vPhi = drag.vTheta = 0;
      el.setPointerCapture(e.pointerId);
      box.dataset.dragging = "true";
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== drag.id) return;
      drag.active = false;
      drag.id = -1;
      if (performance.now() - drag.lastT > 80) drag.vPhi = drag.vTheta = 0;
      delete box.dataset.dragging;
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
      if (!drag.active) {
        // glide on after a flick, then ease the tilt back to the home view
        drag.phi += drag.vPhi;
        drag.theta += drag.vTheta;
        drag.vPhi *= 0.95;
        drag.vTheta *= 0.9;
        drag.theta *= 0.97;
        // after a few idle seconds, turn Texas back to face the viewer
        if (now - drag.lastT > 3000 && Math.abs(drag.vPhi) < 0.002) {
          const home = Math.round(drag.phi / (Math.PI * 2)) * Math.PI * 2;
          drag.phi += (home - drag.phi) * 0.025;
        }
      }
      const arcs: Arc[] = reach.map((r) => {
        const p = reduce ? 1 : ((t * 0.22 + r.offset) % 1.4) / 1.4;
        return { from: FRISCO, to: r.to, progress: [Math.max(0, p * 1.4 - 0.35), Math.min(1, p * 1.4)] as [number, number] };
      });
      const pulse = 0.065 + Math.sin(t * 3) * 0.015;
      const phi = PHI0 + sway + pointer.x + drag.phi;
      globe.update({
        phi,
        theta: 0.22 + drag.theta,
        arcs,
        markers: [{ ...texas[0], size: pulse }, ...texas.slice(1), ...reachMarkers],
      });

      // pin the shining Texas tag to cobe's anchor for the Frisco marker
      anchor ??= box.querySelector<HTMLElement>('div[style*="--cobe-frisco"]');
      if (anchor && tag.current) {
        tag.current.style.left = anchor.style.left;
        tag.current.style.top = anchor.style.top;
        // fade the tag out as Texas turns to the far side
        const facing = Math.cos(phi - PHI0) * Math.cos(drag.theta);
        tag.current.style.opacity = String(Math.max(0, Math.min(1, (facing - 0.15) / 0.35)));
      }
      raf = requestAnimationFrame(frame);
    }

    io.observe(box);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    const fadeIn = setTimeout(() => setReady(true), 120);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeIn);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      globe.destroy();
    };
  }, []);

  return (
    <div ref={wrap} data-cursor="Drag" className="group/globe relative aspect-square w-full">
      <canvas
        ref={canvas}
        className="h-full w-full cursor-grab transition-opacity duration-[2s] group-data-[dragging=true]/globe:cursor-grabbing"
        style={{ opacity: ready ? 1 : 0, contain: "layout paint size", touchAction: "pan-y" }}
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
