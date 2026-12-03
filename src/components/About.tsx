"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { marquee } from "@/lib/data";
import { Reveal } from "./ui";

const statement =
  "I turn product ideas into fast, reliable software. Modern front ends in React and Next.js, solid back ends in Node.js and Laravel, and the cloud foundation to keep it all running. One developer who owns the whole path, from the first Figma frame to the production deploy.";

const principles = [
  { n: "01", title: "Clear communication", body: "Structured written updates every day, so you always know what shipped and what is next." },
  { n: "02", title: "Clean, maintainable code", body: "Typed, documented and handed over in a state your next developer will thank you for." },
  { n: "03", title: "On time, on budget", body: "Scope agreed up front, delivered when promised, with long-term support after launch." },
];

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {children}
    </motion.span>
  );
}

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div aria-hidden className="relative select-none overflow-hidden border-y border-line py-6 md:py-8">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span
                  className={`px-6 text-4xl font-medium tracking-[-0.03em] md:px-10 md:text-6xl ${i % 3 === 1 ? "serif-accent text-accent" : i % 3 === 2 ? "text-stroke" : ""}`}
                >
                  {t}
                </span>
                <span className="h-2 w-2 rotate-45 bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = statement.split(" ");

  return (
    <section id="about" className="shell py-28 md:py-44">
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <p className="label flex items-center gap-3 md:sticky md:top-32">
            <span className="text-accent">01</span>
            <span className="h-px w-10 bg-line" />
            About
          </p>
        </Reveal>
        <div className="md:col-span-9">
          <p
            ref={ref}
            className="text-[clamp(1.7rem,3.9vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.03em]"
          >
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-24 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.1} className="bg-bg">
                <div className="group h-full p-7 transition-colors duration-500 hover:bg-surface md:p-9">
                  <span className="label !text-accent">{p.n}</span>
                  <h3 className="mt-10 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
