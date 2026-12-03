"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import { EASE, Reveal, spotHandlers } from "./ui";

const YEARS = 8;
const SEGMENTS = 10; // ring = a decade; 8 of 10 segments light up
const START_YEAR = 2018;

/* ---------- Experience gauge ---------- */

function Odometer({ value }: { value: number }) {
  return (
    <span className="relative inline-flex h-[1em] overflow-hidden leading-none [padding-inline:0.04em]">
      <motion.span
        className="flex flex-col"
        animate={{ y: `-${value}em` }}
        transition={{ type: "spring", stiffness: 140, damping: 20 }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="text-gradient block h-[1em] leading-none">
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function ExperienceCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.55 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, YEARS, {
      duration: 2.6,
      ease: [0.33, 0, 0.2, 1],
      delay: 0.2,
      onUpdate: (v) => setCount(Math.floor(v + 0.0001)),
    });
    return () => c.stop();
  }, [inView]);

  const R = 74;
  const C = 2 * Math.PI * R;
  const gap = 6;
  const seg = C / SEGMENTS - gap;

  return (
    <div ref={ref} {...spotHandlers()} className="spot relative flex h-full flex-col overflow-hidden rounded-3xl p-7">
      <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(124,108,255,0.25),transparent_70%)] blur-2xl" />
      <div className="relative flex items-center justify-between">
        <span className="label">Experience</span>
        <span className="chip !py-0.5 !text-[0.68rem]">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#67e8f9]" /> Full-stack
        </span>
      </div>

      {/* gauge */}
      <div className="relative mx-auto my-7 aspect-square w-[92%] max-w-[240px]">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
          <defs>
            <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="1" stopColor="#67e8f9" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(167,180,255,0.08)" strokeDasharray="1 5" />
          {Array.from({ length: SEGMENTS }, (_, i) => {
            const on = i < count;
            return (
              <circle
                key={i}
                cx="100"
                cy="100"
                r={R}
                fill="none"
                stroke={on ? "url(#gauge)" : "rgba(255,255,255,0.07)"}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={`${seg} ${C - seg}`}
                strokeDashoffset={-(i * (C / SEGMENTS))}
                style={{
                  transition: "stroke 0.4s, filter 0.4s",
                  filter: on ? "drop-shadow(0 0 6px rgba(124,108,255,0.8))" : "none",
                }}
              />
            );
          })}
        </svg>
        {/* orbiting satellite */}
        <div className="orbit-cw absolute inset-0 [--dur:14s]">
          <span className="absolute left-1/2 top-[1%] h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(103,232,249,0.9)]" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="flex items-start font-[family-name:var(--font-display)] text-[4.2rem] font-extralight leading-none tracking-[-0.05em]">
            <Odometer value={count} />
            <span className="mt-1 text-[1.8rem] text-violet">+</span>
          </p>
          <p className="label mt-2 !tracking-[0.3em]">Years</p>
        </div>
      </div>

      {/* year track */}
      <div className="relative mt-auto">
        <div className="flex justify-between">
          {Array.from({ length: YEARS + 1 }, (_, i) => {
            const lit = i <= count && count > 0;
            return (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full transition-all duration-500"
                style={{
                  background: lit ? "linear-gradient(135deg,#a78bfa,#67e8f9)" : "rgba(255,255,255,0.1)",
                  boxShadow: lit ? "0 0 8px rgba(124,108,255,0.9)" : "none",
                }}
              />
            );
          })}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[0.62rem] text-muted">
          <span>{START_YEAR}</span>
          <span>{START_YEAR + count || START_YEAR}</span>
        </div>
        <p className="mt-5 text-[0.85rem] leading-relaxed text-muted">
          Designing, building and shipping for startups, education, lifestyle and retail brands.
        </p>
      </div>
    </div>
  );
}

/* ---------- Principle cards ---------- */

function IconOrb({ children }: { children: React.ReactNode }) {
  return (
    <span className="ring-gradient relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(109,93,252,0.25),rgba(34,184,216,0.12))] text-ink">
      {children}
    </span>
  );
}

function CommsVisual() {
  const items = [
    { t: "Daily update", d: "Auth flow shipped to staging", c: "#4ade80" },
    { t: "Up next", d: "Dashboard charts & CSV export", c: "#a78bfa" },
  ];
  return (
    <div className="mt-6 space-y-2">
      {items.map((m, i) => (
        <motion.div
          key={m.t}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 + i * 0.35 }}
          className="flex items-center gap-3 rounded-xl bg-white/[0.035] px-3 py-2 ring-1 ring-white/[0.06]"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: m.c, boxShadow: `0 0 8px ${m.c}` }} />
          <span className="min-w-0 text-[0.72rem] leading-tight">
            <span className="block text-soft">{m.t}</span>
            <span className="block truncate text-muted">{m.d}</span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function CodeVisual() {
  const lines = [
    [["kw", "type "], ["ty", "Project"], ["p", " = {"]],
    [["p", "  id: "], ["ty", "string"], ["p", ";"]],
    [["p", "  status: "], ["st", "\"shipped\""], ["p", ";"]],
    [["p", "};"]],
  ];
  const color: Record<string, string> = { kw: "#c4b5fd", ty: "#67e8f9", st: "#86efac", p: "#9aa1bd" };
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ show: { transition: { staggerChildren: 0.4, delayChildren: 0.3 } } }}
      className="mt-6 rounded-xl bg-[#05061a]/70 p-3 font-mono text-[0.7rem] leading-[1.7] ring-1 ring-white/[0.06]"
    >
      {lines.map((l, i) => (
        <motion.div
          key={i}
          variants={{
            hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
            show: { opacity: 1, clipPath: "inset(0 0% 0 0)", transition: { duration: 0.6, ease: "linear" } },
          }}
          className="whitespace-pre"
        >
          <span className="mr-3 text-white/20">{i + 1}</span>
          {l.map(([k, t], j) => (
            <span key={j} style={{ color: color[k] }}>
              {t}
            </span>
          ))}
        </motion.div>
      ))}
    </motion.div>
  );
}

function DeliveryVisual() {
  const stages = ["Plan", "Design", "Build", "Launch"];
  return (
    <div className="mt-6">
      <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#a78bfa,#67e8f9)] shadow-[0_0_12px_rgba(103,232,249,0.8)]"
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
        />
      </div>
      <div className="mt-3 flex justify-between">
        {stages.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0.3 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: 0.5 + i * 0.55 }}
            className="font-mono text-[0.65rem] text-soft"
          >
            {s}
          </motion.span>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 2.6, duration: 0.6 }}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-[0.7rem] text-emerald-300 ring-1 ring-emerald-400/20"
      >
        ✓ Delivered on schedule
      </motion.p>
    </div>
  );
}

const icons = {
  chat: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.4A8 8 0 1 1 21 12Z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth="2.2" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.8-.9.8-2.2-.1-3s-2.1-.8-2.9 0Z" />
      <path d="M12 15 9 12a17 17 0 0 1 2-4.2A10.5 10.5 0 0 1 20 3c0 2.7-.8 7.5-6 11a17 17 0 0 1-2 1Z" />
      <path d="M9 12H5s.6-3 2-4c1.6-1 5 0 5 0M12 15v4s3-.6 4-2c1-1.6 0-5 0-5" />
    </svg>
  ),
};

const principles = [
  { icon: icons.chat, title: "Clear communication", body: "Structured written updates every day, so you always know what shipped and what is next.", visual: <CommsVisual /> },
  { icon: icons.code, title: "Clean, typed code", body: "Documented and handed over in a state your next developer will thank you for.", visual: <CodeVisual /> },
  { icon: icons.rocket, title: "On time, on budget", body: "Scope agreed up front, delivered when promised and supported long after launch.", visual: <DeliveryVisual /> },
];

export default function AboutCards() {
  return (
    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Reveal className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
        <ExperienceCard />
      </Reveal>
      {principles.map((p, i) => (
        <Reveal key={p.title} delay={0.08 * (i + 1)} className={i === 2 ? "sm:col-span-2" : ""}>
          <div {...spotHandlers()} className={`spot h-full rounded-3xl p-6 ${i === 2 ? "md:grid md:grid-cols-[1fr_1.1fr] md:items-center md:gap-8" : ""}`}>
            <div>
              <div className="flex items-center justify-between">
                <IconOrb>{p.icon}</IconOrb>
                <span className="font-mono text-[0.68rem] text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-[1.1rem] font-normal tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{p.body}</p>
            </div>
            {p.visual}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
