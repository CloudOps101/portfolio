"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { steps } from "@/lib/data";
import Planet, { type PlanetKind } from "./Planet";
import { SectionHead } from "./ui";

const kinds: PlanetKind[] = ["mars", "saturn", "neptune", "earth"];
const W = 1000;
const H = 170;
const xs = [125, 375, 625, 875];
const yAt = (x: number) => 85 + 38 * Math.cos((Math.PI * (x - 125)) / 250);
const PATH = (() => {
  let d = `M 0 ${yAt(0).toFixed(1)}`;
  for (let x = 10; x <= W; x += 10) d += ` L ${x} ${yAt(x).toFixed(1)}`;
  return d;
})();

function useLit(progress: MotionValue<number>, at: number) {
  return useTransform(progress, [Math.max(0, at - 0.07), at], [0, 1]);
}

function StepText({ s, lit, center }: { s: (typeof steps)[number]; lit: MotionValue<number>; center?: boolean }) {
  const opacity = useTransform(lit, [0, 1], [0.35, 1]);
  const y = useTransform(lit, [0, 1], [16, 0]);
  return (
    <motion.div style={{ opacity, y }} className={center ? "text-center" : ""}>
      <p className="label">Step {s.n}</p>
      <h3 className="mt-2 text-[1.3rem] font-light tracking-[-0.02em]">{s.title}</h3>
      <p className={`mt-2 max-w-[17rem] text-[0.88rem] leading-relaxed text-muted ${center ? "mx-auto" : ""}`}>{s.body}</p>
    </motion.div>
  );
}

function DesktopStep({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const lit = useLit(progress, xs[i] / W);
  return (
    <div className="absolute top-0 -translate-x-1/2" style={{ left: `${(xs[i] / W) * 100}%`, width: "24%" }}>
      <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: yAt(xs[i]) }}>
        <Planet kind={kinds[i]} lit={lit} size={86} />
      </div>
      <div style={{ paddingTop: H + 28 }}>
        <StepText s={steps[i]} lit={lit} center />
      </div>
    </div>
  );
}

function MobileStep({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const lit = useLit(progress, (i + 0.5) / steps.length);
  return (
    <li className="relative grid grid-cols-[72px_1fr] items-start gap-5">
      <div className="flex justify-center pt-1">
        <Planet kind={kinds[i]} lit={lit} size={50} />
      </div>
      <StepText s={steps[i]} lit={lit} />
    </li>
  );
}

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const cometRef = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // keep the comet on the drawn tip of the orbit
  useMotionValueEvent(progress, "change", (v) => {
    const path = pathRef.current;
    const comet = cometRef.current;
    const box = ref.current;
    if (!path || !comet || !box) return;
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(Math.min(1, Math.max(0, v)) * len);
    comet.style.transform = `translate(${(pt.x / W) * box.clientWidth}px, ${pt.y}px)`;
    comet.style.opacity = v > 0.01 && v < 0.995 ? "1" : "0";
  });

  return (
    <section id="process" className="shell py-28 md:py-40">
      <SectionHead
        index="05"
        label="How I work"
        title={["A calm, predictable", <span key="b" className="serif text-gradient text-[1.1em]">path to launch.</span>]}
        aside="Four stops on every project. No surprises: clear scope, a staging preview of every change and a written update every day."
      />

      {desktop !== false ? (
        <div ref={ref} className="relative hidden md:block" style={{ minHeight: H + 210 }}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 w-full overflow-visible" style={{ height: H }}>
            <defs>
              <linearGradient id="orbit-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#a78bfa" />
                <stop offset="0.5" stopColor="#7aa2ff" />
                <stop offset="1" stopColor="#67e8f9" />
              </linearGradient>
            </defs>
            <path d={PATH} fill="none" stroke="rgba(167,180,255,0.14)" strokeWidth="1.2" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
            <motion.path
              ref={pathRef}
              d={PATH}
              fill="none"
              stroke="url(#orbit-grad)"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: progress, filter: "drop-shadow(0 0 6px rgba(124,108,255,0.9))" }}
            />
          </svg>
          <div ref={cometRef} className="pointer-events-none absolute left-0 top-0 opacity-0">
            <span className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_4px_rgba(103,232,249,0.95)]" />
            <span className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.45),transparent_70%)]" />
          </div>
          {steps.map((s, i) => (
            <DesktopStep key={s.n} i={i} progress={progress} />
          ))}
        </div>
      ) : (
        <div ref={ref} className="relative">
          <div className="absolute bottom-6 left-9 top-6 w-px bg-[repeating-linear-gradient(180deg,rgba(167,180,255,0.25)_0_3px,transparent_3px_10px)]" />
          <motion.div style={{ scaleY: progress }} className="absolute bottom-6 left-9 top-6 w-px origin-top bg-[linear-gradient(180deg,#a78bfa,#67e8f9)]" />
          <ol className="relative flex flex-col gap-12">
            {steps.map((s, i) => (
              <MobileStep key={s.n} i={i} progress={progress} />
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
