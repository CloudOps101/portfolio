"use client";

import { motion, type MotionValue, useTransform } from "motion/react";

export type PlanetKind = "rocky" | "ringed" | "gas" | "ocean";

const glow: Record<PlanetKind, string> = {
  rocky: "167,139,250",
  ringed: "251,146,120",
  gas: "103,200,249",
  ocean: "52,211,153",
};

const surface: Record<PlanetKind, string> = {
  rocky: [
    "radial-gradient(circle at 64% 62%, rgba(30,10,70,0.55) 0 7%, transparent 8%)",
    "radial-gradient(circle at 38% 70%, rgba(30,10,70,0.45) 0 5%, transparent 6%)",
    "radial-gradient(circle at 70% 34%, rgba(30,10,70,0.4) 0 4%, transparent 5%)",
    "radial-gradient(circle at 30% 26%, #f3e8ff 0%, #a78bfa 30%, #5b3bc4 62%, #1a0b45 100%)",
  ].join(","),
  ringed: "radial-gradient(circle at 30% 26%, #ffedd5 0%, #fb9b7a 32%, #b4466a 68%, #2b0b1f 100%)",
  gas: [
    "repeating-linear-gradient(172deg, rgba(255,255,255,0.0) 0 9%, rgba(255,255,255,0.18) 9% 13%, rgba(14,40,90,0.35) 13% 19%, rgba(255,255,255,0.08) 19% 24%)",
    "radial-gradient(circle at 30% 26%, #e0f2fe 0%, #60a5fa 34%, #1e40af 70%, #08113a 100%)",
  ].join(","),
  ocean: [
    "radial-gradient(ellipse at 38% 40%, rgba(134,239,172,0.85) 0 9%, transparent 14%)",
    "radial-gradient(ellipse at 64% 64%, rgba(134,239,172,0.7) 0 7%, transparent 12%)",
    "radial-gradient(ellipse at 66% 28%, rgba(255,255,255,0.5) 0 5%, transparent 9%)",
    "radial-gradient(circle at 30% 26%, #ccfbf1 0%, #2dd4bf 30%, #0f766e 64%, #022c22 100%)",
  ].join(","),
};

export default function Planet({ kind, lit, size = 68 }: { kind: PlanetKind; lit: MotionValue<number>; size?: number }) {
  const rgb = glow[kind];
  const filter = useTransform(lit, (v) => `saturate(${0.2 + v * 0.8}) brightness(${0.45 + v * 0.55})`);
  const scale = useTransform(lit, [0, 1], [0.82, 1]);
  const shadow = useTransform(
    lit,
    (v) =>
      `inset -${size * 0.18}px -${size * 0.14}px ${size * 0.32}px rgba(0,0,0,0.72), inset ${size * 0.05}px ${size * 0.05}px ${size * 0.14}px rgba(255,255,255,0.28), 0 0 ${size * 0.7 * v}px rgba(${rgb},${0.55 * v})`,
  );
  const haloOpacity = useTransform(lit, [0, 1], [0, 1]);

  return (
    <motion.div style={{ scale, width: size, height: size }} className="relative">
      {/* atmosphere halo */}
      <motion.span
        style={{ opacity: haloOpacity, background: `radial-gradient(circle, rgba(${rgb},0.35), transparent 68%)` }}
        className="absolute -inset-[60%] rounded-full"
      />

      {kind === "ringed" && (
        <span
          className="absolute left-1/2 top-1/2 h-[42%] w-[190%] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border-[3px] border-[rgba(255,214,190,0.45)]"
          style={{ boxShadow: "0 0 12px rgba(251,146,120,0.35)" }}
        />
      )}

      <motion.span
        style={{ filter, boxShadow: shadow, background: surface[kind], backgroundSize: kind === "gas" ? "200% 100%, 100% 100%" : undefined }}
        className={`absolute inset-0 rounded-full ${kind === "gas" ? "planet-spin" : ""}`}
      />

      {/* front half of the ring passes over the planet */}
      {kind === "ringed" && (
        <motion.span
          style={{ filter }}
          className="absolute left-1/2 top-1/2 h-[42%] w-[190%] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border-[3px] border-[rgba(255,214,190,0.7)] [clip-path:inset(50%_0_0_0)]"
        />
      )}

      {kind === "ocean" && (
        <div className="orbit-cw absolute -inset-[42%] [--dur:9s]">
          <motion.span
            style={{ filter }}
            className="absolute left-1/2 top-0 h-[16%] w-[16%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_30%_30%,#f8fafc,#94a3b8_55%,#334155)]"
          />
        </div>
      )}
    </motion.div>
  );
}
