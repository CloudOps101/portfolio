"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { profile } from "@/lib/data";
import { Eyebrow, Reveal } from "./ui";
import AboutCards from "./AboutCards";

const statement =
  "I turn product ideas into fast, reliable software — modern front ends in React and Next.js, solid back ends in Node.js and Laravel, and clean data models in PostgreSQL. One developer who owns the whole path, from the first Figma frame to launch day and beyond.";

const highlight = new Set(["React", "Next.js,", "Node.js", "Laravel,", "PostgreSQL."]);

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const blur = useTransform(progress, range, ["blur(4px)", "blur(0px)"]);
  return (
    <motion.span style={{ opacity, filter: blur }} className={`mr-[0.28em] inline-block ${highlight.has(children) ? "text-gradient" : ""}`}>
      {children}
    </motion.span>
  );
}

function LocalTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: profile.timezone, hour: "2-digit", minute: "2-digit", hour12: true });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <>{time}</>;
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = statement.split(" ");

  return (
    <section id="about" className="shell py-28 md:py-40">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow index="01">About me</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.8rem)] font-light leading-[1.1] tracking-[-0.035em]">
                Full-stack,
                <br />
                <span className="serif text-gradient text-[1.1em]">end to end.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 space-y-3 text-[0.88rem] text-muted">
                <p className="flex items-center gap-3">
                  <span className="live-dot" /> Based in {profile.location}, working remotely
                </p>
                <p className="flex items-center gap-3 pl-[1px]">
                  <span className="h-[7px] w-[7px] rounded-full bg-violet" /> Local time <span className="text-soft tabular-nums"><LocalTime /></span> CT
                </p>
                <p className="flex items-center gap-3 pl-[1px]">
                  <span className="h-[7px] w-[7px] rounded-full bg-cyan" /> Clients in the US, Canada &amp; Europe
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <p ref={ref} className="font-[family-name:var(--font-display)] text-[clamp(1.35rem,2.6vw,2.15rem)] font-light leading-[1.45] tracking-[-0.02em]">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>

          <AboutCards />
        </div>
      </div>
    </section>
  );
}
