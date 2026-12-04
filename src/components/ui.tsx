"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  blur = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  blur?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Masked line-by-line reveal for headings. */
export function Lines({
  lines,
  className,
  delay = 0,
  onView = true,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  onView?: boolean;
}) {
  return (
    <span className={className}>
      {lines.map((line, i) => {
        const anim = { y: "0%", rotate: 0 };
        const transition = { duration: 1.2, ease: EASE, delay: delay + i * 0.1 };
        return (
          <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
            <motion.span
              className="block origin-left will-change-transform"
              initial={{ y: "105%", rotate: 2 }}
              {...(onView ? { whileInView: anim, viewport: { once: true, margin: "0px 0px -6% 0px" } } : { animate: anim })}
              transition={transition}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, index }: { children: ReactNode; index?: string }) {
  return (
    <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(135deg,#a78bfa,#67e8f9)] shadow-[0_0_10px_rgba(167,139,250,0.9)]" />
      {index && <span className="label !text-soft">{index}</span>}
      <span className="label !text-soft">{children}</span>
    </span>
  );
}

export function SectionHead({
  index,
  label,
  title,
  aside,
  center = false,
}: {
  index: string;
  label: string;
  title: ReactNode[];
  aside?: ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-14 md:mb-20 ${center ? "mx-auto max-w-3xl text-center" : "grid gap-8 md:grid-cols-12 md:items-end"}`}
    >
      <div className={center ? "" : "md:col-span-7"}>
        <Reveal>
          <Eyebrow index={index}>{label}</Eyebrow>
        </Reveal>
        <h2 className="mt-6 text-[clamp(2rem,4.4vw,3.5rem)] font-light leading-[1.08] tracking-[-0.035em]">
          <Lines lines={title} />
        </h2>
      </div>
      {aside && (
        <Reveal delay={0.15} className={center ? "mt-6" : "md:col-span-5"}>
          <p className={`text-[0.98rem] leading-relaxed text-muted ${center ? "mx-auto max-w-xl" : "max-w-md md:ml-auto"}`}>
            {aside}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** Tracks the pointer inside an element as --mx / --my for `.spot` cards. */
export function spotHandlers() {
  return {
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
  };
}

export function CountUp({ value, decimals = 0, suffix = "", delay = 0 }: { value: number; decimals?: number; suffix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [v, setV] = useState(0);
  const [mountedAt] = useState(() => (typeof performance !== "undefined" ? performance.now() : 0));
  useEffect(() => {
    if (!inView) return;
    // The delay is measured from mount, so a number scrolled into view later starts right away.
    const remaining = Math.max(0, delay - (performance.now() - mountedAt) / 1000);
    const c = animate(0, value, { duration: 2, ease: EASE, delay: remaining, onUpdate: setV });
    return () => c.stop();
  }, [inView, value, delay, mountedAt]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function ParallaxMedia({ children, className, amount = 8 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y, scale: 1 + (amount * 2) / 100 }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

export function DownloadIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M8 2.5v7.5M4.8 7 8 10.2 11.2 7M3 13.3h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
