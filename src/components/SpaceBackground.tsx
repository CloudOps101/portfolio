"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; r: number; tw: number; sp: number; hue: number };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number; max: number };

const HUES = [
  [255, 255, 255],
  [196, 181, 253],
  [165, 180, 252],
  [103, 232, 249],
];

/**
 * Fixed, full-viewport deep-space layer: three depths of twinkling stars with scroll
 * and pointer parallax, a "constellation" that links nearby stars to the cursor,
 * occasional meteors, and slow nebula clouds behind it all.
 */
export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars: Star[] = [];
    const meteors: Meteor[] = [];
    const mouse = { x: -9999, y: -9999, tx: 0, ty: 0, px: 0, py: 0 };
    let raf = 0;
    let running = true;
    let nextMeteor = performance.now() + 2500;

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(520, Math.round((w * h) / 3800));
      stars = Array.from({ length: count }, () => {
        const z = Math.pow(Math.random(), 1.8) * 0.9 + 0.1;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: 0.25 + z * 1.25,
          tw: Math.random() * Math.PI * 2,
          sp: 0.6 + Math.random() * 1.8,
          hue: Math.random() < 0.72 ? 0 : 1 + Math.floor(Math.random() * 3),
        };
      });
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.tx = (e.clientX / w - 0.5) * 2;
      mouse.ty = (e.clientY / h - 0.5) * 2;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVis = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(frame);
    };

    const frame = (t: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      mouse.px += (mouse.tx - mouse.px) * 0.04;
      mouse.py += (mouse.ty - mouse.py) * 0.04;

      const near: { x: number; y: number; d: number }[] = [];

      for (const s of stars) {
        const ox = mouse.px * s.z * 18;
        const oy = mouse.py * s.z * 12;
        let y = (s.y - scroll * s.z * 0.12 + oy) % h;
        if (y < 0) y += h;
        let x = (s.x + ox) % w;
        if (x < 0) x += w;
        const tw = reduce ? 0.85 : 0.55 + 0.45 * Math.sin(t * 0.001 * s.sp + s.tw);
        const a = (0.25 + s.z * 0.75) * tw;
        const [r, g, b] = HUES[s.hue];
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.z > 0.82) {
          // soft glow on the closest stars
          ctx.fillStyle = `rgba(${r},${g},${b},${a * 0.12})`;
          ctx.beginPath();
          ctx.arc(x, y, s.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        if (s.z > 0.45) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 150) near.push({ x, y, d });
        }
      }

      // constellation around the pointer
      if (near.length) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < near.length; i++) {
          const p = near[i];
          const a = (1 - p.d / 150) * 0.5;
          ctx.strokeStyle = `rgba(167,180,255,${a})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
          for (let j = i + 1; j < near.length; j++) {
            const q = near[j];
            const dd = Math.hypot(p.x - q.x, p.y - q.y);
            if (dd < 90) {
              ctx.strokeStyle = `rgba(103,232,249,${(1 - dd / 90) * a * 0.8})`;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }
      }

      // meteors
      if (!reduce && t > nextMeteor) {
        const speed = 9 + Math.random() * 6;
        const ang = (Math.PI / 180) * (18 + Math.random() * 22);
        meteors.push({
          x: Math.random() * w * 0.9 + w * 0.1,
          y: Math.random() * h * 0.35,
          vx: -Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          life: 0,
          max: 55 + Math.random() * 35,
        });
        nextMeteor = t + 3500 + Math.random() * 6000;
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;
        const p = m.life / m.max;
        const alpha = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;
        const tail = 14;
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail);
        grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
        grad.addColorStop(0.3, `rgba(167,180,255,${alpha * 0.5})`);
        grad.addColorStop(1, "rgba(103,232,249,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail);
        ctx.stroke();
        if (m.life >= m.max) meteors.splice(i, 1);
      }

      raf = requestAnimationFrame(frame);
    };

    build();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", build);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0b0f2a_0%,#03040b_60%)]" />
      <div className="nebula absolute -left-[15%] -top-[10%] h-[60vmax] w-[60vmax] rounded-full bg-[#4c2fd1]/[0.16]" />
      <div
        className="nebula absolute -right-[20%] top-[25%] h-[55vmax] w-[55vmax] rounded-full bg-[#0e7490]/[0.16]"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="nebula absolute bottom-[-30%] left-[20%] h-[50vmax] w-[50vmax] rounded-full bg-[#7c3aed]/[0.10]"
        style={{ animationDelay: "-15s" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(3,4,11,0.75)_100%)]" />
    </div>
  );
}
