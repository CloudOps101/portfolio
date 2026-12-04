"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { tech, TechIcon, type TechKey } from "@/lib/icons";
import { EASE } from "./ui";

const outer: { id: TechKey; a: number }[] = [
  { id: "react", a: -30 },
  { id: "node", a: 60 },
  { id: "postgres", a: 150 },
  { id: "shopify", a: 240 },
];
const inner: { id: TechKey; a: number }[] = [
  { id: "next", a: 20 },
  { id: "typescript", a: 140 },
  { id: "laravel", a: 260 },
];

function Planet({ id, angle, radius, dir, dur }: { id: TechKey; angle: number; radius: number; dir: "cw" | "ccw"; dur: string }) {
  const color = tech[id].color;
  return (
    // zero-size anchor exactly on the orbit line, so every rotation pivots on the logo's centre
    <div
      className="absolute left-1/2 top-1/2 h-0 w-0"
      style={{ transform: `rotate(${angle}deg) translateX(${radius}cqw) rotate(${-angle}deg)` }}
    >
      {/* counter-rotate against the orbit so the logo stays upright */}
      <div className={`absolute left-0 top-0 h-0 w-0 ${dir === "cw" ? "orbit-ccw" : "orbit-cw"}`} style={{ ["--dur" as string]: dur }}>
        <div className="group/icon absolute left-0 top-0 h-[8.5cqw] max-h-10 w-[8.5cqw] max-w-10 -translate-x-1/2 -translate-y-1/2">
          <span
            aria-hidden
            className="absolute -inset-[70%] rounded-full opacity-60 blur-md transition-opacity duration-500 group-hover/icon:opacity-100"
            style={{ background: `radial-gradient(circle, ${color}55, transparent 62%)` }}
          />
          <TechIcon
            id={id}
            className="relative h-full w-full drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover/icon:scale-110"
          />
        </div>
      </div>
    </div>
  );
}

export default function OrbitAvatar({ delay = 0 }: { delay?: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, filter: "blur(16px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.6, ease: EASE, delay }}
      className="relative mx-auto aspect-square w-[min(84vw,480px)] [container-type:inline-size] [perspective:1000px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="absolute inset-0">
        {/* core glow */}
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(124,108,255,0.55),rgba(34,184,216,0.18)_50%,transparent_70%)] blur-2xl" />

        {/* outer orbit */}
        <div className="orbit-cw absolute inset-0 rounded-full [--dur:60s]">
          <div className="absolute inset-0 rounded-full border border-dashed border-white/[0.09]" />
          {outer.map((p) => (
            <Planet key={p.id} id={p.id} angle={p.a} radius={50} dir="cw" dur="60s" />
          ))}
        </div>

        {/* inner orbit */}
        <div className="orbit-ccw absolute inset-[13%] rounded-full [--dur:40s]">
          <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_90deg,transparent_0deg,rgba(103,232,249,0.5)_40deg,transparent_80deg)] [mask:radial-gradient(circle,transparent_calc(50%-1px),#000_calc(50%-1px),#000_50%,transparent_50%)]" />
          {inner.map((p) => (
            <Planet key={p.id} id={p.id} angle={p.a} radius={37} dir="ccw" dur="40s" />
          ))}
        </div>

        {/* avatar */}
        <div className="absolute inset-[26%]">
          <div className="ripple absolute inset-0 rounded-full border border-violet/40" />
          <div className="ripple absolute inset-0 rounded-full border border-cyan/30" style={{ animationDelay: "-1.8s" }} />
          <div className="orbit-cw absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#a78bfa,#4f8cff,#67e8f9,transparent_62%,#a78bfa)] [--dur:8s]" />
          <div className="absolute inset-0 rounded-full bg-bg p-[5px]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#121633]">
              <Image
                src="/images/opeyemi.webp"
                alt="Portrait of Opeyemi Ayeni"
                fill
                priority
                sizes="260px"
                className="scale-[1.08] object-cover object-[50%_22%]"
              />
              <div className="absolute inset-0 rounded-full shadow-[inset_0_-30px_50px_-20px_rgba(3,4,11,0.7),inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
            </div>
          </div>
        </div>

        {/* floating badges */}
        <div className="float absolute left-[-2%] top-[16%]" style={{ transform: "translateZ(40px)" }}>
          <div className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]">
            <span className="font-[family-name:var(--font-display)] text-lg font-light text-gradient">8+</span>
            <span className="text-[0.7rem] leading-tight text-soft">
              years
              <br />
              shipping
            </span>
          </div>
        </div>
        <div className="float absolute bottom-[14%] right-[-3%]" style={{ animationDelay: "-3s" }}>
          <div className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]">
            <span className="text-amber-300">★</span>
            <span className="text-[0.7rem] leading-tight text-soft">
              <span className="text-ink">5.0</span> client
              <br />
              rating
            </span>
          </div>
        </div>
        <div className="absolute bottom-[2%] left-1/2 -translate-x-1/2">
          <div className="glass flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.72rem] text-soft">
            <span className="live-dot" /> Available for projects
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
