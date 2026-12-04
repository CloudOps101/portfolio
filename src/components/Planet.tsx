"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type MotionValue, useTransform } from "motion/react";
import { getTexture, TH, TW, type PlanetKind } from "@/lib/planetTextures";

export type { PlanetKind };

type Spec = {
  /** canvas extent relative to the planet's diameter */
  extent: number;
  /** seconds per full rotation */
  period: number;
  /** axial tilt on screen (radians, clockwise) */
  tilt: number;
  /** how far the north pole leans toward the viewer (radians) */
  lean: number;
  rings?: boolean;
  /** atmosphere colour and strength */
  atmo?: [number, number, number, number];
  glow: string;
};

const SPECS: Record<PlanetKind, Spec> = {
  mars: { extent: 1.06, period: 70, tilt: 0.25, lean: 0.12, atmo: [255, 170, 130, 0.35], glow: "232,120,80" },
  saturn: { extent: 2.5, period: 36, tilt: -0.36, lean: 0.42, rings: true, glow: "236,200,140" },
  neptune: { extent: 1.16, period: 28, tilt: 0.3, lean: 0.1, atmo: [130, 180, 255, 0.85], glow: "90,140,255" },
  earth: { extent: 1.16, period: 52, tilt: 0.41, lean: 0.2, atmo: [120, 180, 255, 0.95], glow: "90,170,255" },
};

// sunlight from the upper left, slightly in front
const LIGHT = (() => {
  const v = [-0.62, 0.42, 0.66];
  const m = Math.hypot(v[0], v[1], v[2]);
  return v.map((c) => c / m) as [number, number, number];
})();

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Saturn's ring system by radius (in planet radii): opacity and brightness. */
function ringAt(r: number): [number, number] {
  if (r < 1.24 || r > 2.27) return [0, 0];
  const grain = 0.82 + 0.18 * Math.sin(r * 140) * Math.sin(r * 57);
  if (r < 1.53) return [0.18 * grain, 0.55]; // C ring, faint
  if (r < 1.95) return [(0.75 + 0.2 * smooth(1.53, 1.75, r)) * grain, 0.98]; // B ring, bright and dense
  if (r < 2.03) return [0.06, 0.4]; // Cassini division
  if (r > 2.21 && r < 2.225) return [0.08, 0.5]; // Encke gap
  return [0.55 * grain, 0.82]; // A ring
}

type Geometry = {
  D: number;
  base: Uint32Array; // static pixels (rings, halo)
  idx: Int32Array;
  ub: Float32Array;
  row: Int32Array;
  shade: Float32Array;
  night: Float32Array;
  rim: Float32Array;
  cov: Float32Array;
  ring: Float32Array; // r,g,b,a,front per planet pixel
};

function buildGeometry(spec: Spec, diameterPx: number): Geometry {
  const R = diameterPx / 2;
  const D = Math.ceil(diameterPx * spec.extent);
  const half = D / 2;
  const ca = Math.cos(spec.tilt);
  const sa = Math.sin(spec.tilt);
  const cb = Math.cos(spec.lean);
  const sb = Math.sin(spec.lean);
  // light in the planet's rotated screen frame
  const L = [LIGHT[0] * ca - LIGHT[1] * sa, LIGHT[0] * sa + LIGHT[1] * ca, LIGHT[2]];
  const N = [0, cb, sb]; // ring plane normal = spin axis
  const NL = N[1] * L[1] + N[2] * L[2];

  const base = new Uint32Array(D * D);
  const idx: number[] = [];
  const ub: number[] = [];
  const row: number[] = [];
  const shade: number[] = [];
  const night: number[] = [];
  const rim: number[] = [];
  const cov: number[] = [];
  const ring: number[] = [];
  const ringCol = [214, 196, 162];

  const ringSample = (xr: number, yr: number) => {
    if (!spec.rings) return null;
    const t = (-yr * cb) / sb;
    const r = Math.hypot(xr, yr, t);
    const [a, b] = ringAt(r);
    if (a <= 0) return null;
    // planet shadow on the rings
    const PL = xr * L[0] + yr * L[1] + t * L[2];
    const disc = PL * PL - (r * r - 1);
    const shadowed = disc > 0 && -PL + Math.sqrt(disc) > 0;
    const lightK = shadowed ? 0.1 : 0.55 + 0.45 * Math.abs(NL);
    return { t, a, c: ringCol.map((v) => v * b * lightK) };
  };

  for (let py = 0; py < D; py++) {
    for (let px = 0; px < D; px++) {
      const X = (px + 0.5 - half) / R;
      const Y = -(py + 0.5 - half) / R;
      const xr = X * ca - Y * sa;
      const yr = X * sa + Y * ca;
      const d2 = xr * xr + yr * yr;
      const d = Math.sqrt(d2);
      const coverage = clamp((1 - d) * R + 0.5);
      const rs = ringSample(xr, yr);
      const p = py * D + px;

      if (coverage <= 0) {
        // outside the disc: rings or atmospheric halo only
        let r = 0;
        let g = 0;
        let b = 0;
        let a = 0;
        if (spec.atmo && d < spec.extent) {
          const k = Math.pow(clamp(1 - (d - 1) / (spec.extent - 1)), 2.4);
          const sun = clamp((xr * L[0] + yr * L[1]) / d + 0.45);
          a = k * spec.atmo[3] * sun * 0.75;
          [r, g, b] = spec.atmo;
        }
        if (rs) {
          const ra = rs.a;
          r = rs.c[0] * ra + r * a * (1 - ra);
          g = rs.c[1] * ra + g * a * (1 - ra);
          b = rs.c[2] * ra + b * a * (1 - ra);
          a = ra + a * (1 - ra);
          if (a > 0) {
            r /= a;
            g /= a;
            b /= a;
          }
        }
        if (a > 0) base[p] = ((Math.round(a * 255) << 24) | (Math.round(b) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0;
        continue;
      }

      const dd = Math.min(d2, 1);
      const z = Math.sqrt(1 - dd);
      // body frame: y is the spin axis
      const by = yr * cb + z * sb;
      const bz = -yr * sb + z * cb;
      const lat = Math.asin(clamp(by, -1, 1));
      const lon = Math.atan2(xr, bz);

      const dot = xr * L[0] + yr * L[1] + z * L[2];
      let s = 0.035 + 1.05 * smooth(-0.12, 0.9, dot);
      // limb darkening, stronger on the gas giants
      s *= spec.atmo && spec.atmo[3] > 0.5 ? 0.55 + 0.45 * Math.pow(z, 0.45) : 0.75 + 0.25 * Math.pow(z, 0.3);
      // ring shadow cast on the planet
      if (spec.rings && Math.abs(NL) > 1e-3) {
        const ND = N[1] * yr + N[2] * z;
        const sAlong = -ND / NL;
        if (sAlong > 0) {
          const q = [xr + sAlong * L[0], yr + sAlong * L[1], z + sAlong * L[2]];
          const [oa] = ringAt(Math.hypot(q[0], q[1], q[2]));
          s *= 1 - oa * 0.75;
        }
      }

      idx.push(p);
      ub.push(lon / (Math.PI * 2) + 0.5);
      row.push(Math.min(TH - 1, Math.floor((0.5 - lat / Math.PI) * TH)) * TW);
      shade.push(s);
      night.push(smooth(0.05, -0.25, dot));
      rim.push(spec.atmo ? Math.pow(1 - z, 2.6) * spec.atmo[3] * clamp(dot + 0.35) : 0);
      cov.push(coverage);
      if (rs) ring.push(rs.c[0], rs.c[1], rs.c[2], rs.a, rs.t > z ? 1 : 0);
      else ring.push(0, 0, 0, 0, 0);
    }
  }

  return {
    D,
    base,
    idx: Int32Array.from(idx),
    ub: Float32Array.from(ub),
    row: Int32Array.from(row),
    shade: Float32Array.from(shade),
    night: Float32Array.from(night),
    rim: Float32Array.from(rim),
    cov: Float32Array.from(cov),
    ring: Float32Array.from(ring),
  };
}

export default function Planet({ kind, lit, size = 80 }: { kind: PlanetKind; lit: MotionValue<number>; size?: number }) {
  const spec = SPECS[kind];
  const canvas = useRef<HTMLCanvasElement>(null);
  const moon = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  const filter = useTransform(lit, (v) => `saturate(${0.35 + v * 0.65}) brightness(${0.5 + v * 0.55})`);
  const scale = useTransform(lit, [0, 1], [0.84, 1]);
  const haloOpacity = useTransform(lit, [0, 1], [0, 0.9]);

  useEffect(() => {
    const el = canvas.current!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    let last = 0;
    let disposed = false;
    let draw: ((now: number) => void) | null = null;

    // generate the surface off the critical path, staggered per planet
    const delay = { mars: 60, saturn: 180, neptune: 300, earth: 420 }[kind];
    const boot = setTimeout(() => {
      if (disposed) return;
      const tex = getTexture(kind);
      const g = buildGeometry(spec, Math.round(size * dpr));
      el.width = g.D;
      el.height = g.D;
      const ctx = el.getContext("2d")!;
      const img = ctx.createImageData(g.D, g.D);
      const out = new Uint32Array(img.data.buffer);
      const start = performance.now() - Math.random() * spec.period * 1000;
      const atmo = spec.atmo ?? [0, 0, 0, 0];

      draw = (now: number) => {
        const t = (now - start) / 1000;
        const rot = t / spec.period;
        const cloudRot = rot * 1.18 + 0.3;
        out.set(g.base);
        const { idx, ub, row, shade, night, rim, cov, ring } = g;
        for (let k = 0; k < idx.length; k++) {
          const u = ub[k] + rot;
          const col = ((u - Math.floor(u)) * TW) | 0;
          const texel = tex.color[row[k] + col];
          const s = shade[k];
          let r = ((texel >> 16) & 255) * s;
          let gg = ((texel >> 8) & 255) * s;
          let b = (texel & 255) * s;
          if (tex.clouds) {
            const uc = ub[k] + cloudRot;
            const ti = row[k] + (((uc - Math.floor(uc)) * TW) | 0);
            const ca = tex.clouds[ti] / 255;
            const cs = 255 * Math.min(1.08, s * 1.06);
            r += (cs - r) * ca;
            gg += (cs - gg) * ca;
            b += (cs - b) * ca;
            const city = tex.lights![row[k] + col] / 255;
            if (city > 0) {
              const n = night[k] * city * (1 - ca * 0.8);
              r += 255 * n;
              gg += 178 * n;
              b += 96 * n;
            }
          }
          const rm = rim[k];
          r += atmo[0] * rm;
          gg += atmo[1] * rm;
          b += atmo[2] * rm;
          let a = cov[k];
          const ra = ring[k * 5 + 3];
          if (ra > 0) {
            if (ring[k * 5 + 4]) {
              r += (ring[k * 5] - r) * ra;
              gg += (ring[k * 5 + 1] - gg) * ra;
              b += (ring[k * 5 + 2] - b) * ra;
            } else if (a < 1) {
              // anti-aliased limb over the ring behind it
              const ia = 1 - a;
              r = r * a + ring[k * 5] * ia;
              gg = gg * a + ring[k * 5 + 1] * ia;
              b = b * a + ring[k * 5 + 2] * ia;
              a = a + ra * ia;
            }
          }
          out[idx[k]] =
            ((Math.round(a * 255) << 24) |
              ((b > 255 ? 255 : b) << 16) |
              ((gg > 255 ? 255 : gg) << 8) |
              (r > 255 ? 255 : r)) >>>
            0;
        }
        ctx.putImageData(img, 0, 0);

        // the Moon's inclined orbit around Earth, passing behind the limb
        if (moon.current) {
          const th = t * ((Math.PI * 2) / 14);
          const ox = Math.cos(th) * size * 0.82;
          const oy = Math.sin(th) * size * 0.2;
          const rx = ox * Math.cos(-0.32) - oy * Math.sin(-0.32);
          const ry = ox * Math.sin(-0.32) + oy * Math.cos(-0.32);
          moon.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
          moon.current.style.zIndex = Math.sin(th) < 0 ? "0" : "2";
        }
      };

      draw(performance.now());
      setReady(true);
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    }, delay);

    function loop(now: number) {
      if (!visible || !draw) return;
      if (now - last > 33) {
        last = now;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && draw && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(el);

    return () => {
      disposed = true;
      clearTimeout(boot);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [kind, size, spec]);

  return (
    <motion.div style={{ scale, width: size, height: size }} className="relative">
      {/* soft light scattered around the planet when it is "lit" */}
      <motion.span
        aria-hidden
        style={{ opacity: haloOpacity, background: `radial-gradient(circle, rgba(${spec.glow},0.28), transparent 66%)` }}
        className="absolute -inset-[70%] rounded-full"
      />
      <motion.div style={{ filter }} className="absolute inset-0">
        <canvas
          ref={canvas}
          aria-hidden
          className="absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700"
          style={{ width: size * spec.extent, height: size * spec.extent, opacity: ready ? 1 : 0 }}
        />
        {kind === "earth" && (
          <span
            ref={moon}
            aria-hidden
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{
              width: size * 0.17,
              height: size * 0.17,
              background: "radial-gradient(circle at 32% 30%, #f1f1ee 0%, #b9b8b2 30%, #6f6e6a 58%, #1d1d1f 82%, #08080a 100%)",
              boxShadow: "inset -1px -1px 2px rgba(0,0,0,0.6)",
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
