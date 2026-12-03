"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { certifications, experience } from "@/lib/data";
import { Reveal, SectionHead } from "./ui";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="experience" className="shell py-28 md:py-44">
      <SectionHead
        index="05"
        label="Experience"
        title={[
          "A decade from",
          <span key="b">
            servers to <span className="serif-accent text-accent">screens.</span>
          </span>,
        ]}
      />

      <div ref={ref} className="relative">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-[25%]" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent md:left-[25%]"
        />
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={0.05}>
            <div className="relative grid gap-4 pb-14 pl-8 md:grid-cols-4 md:gap-0 md:pb-20 md:pl-0">
              <span className="absolute -left-[5px] top-2 h-[11px] w-[11px] rounded-full border-2 border-accent bg-bg md:left-[calc(25%-5px)]" />
              <p className="label pt-1.5 md:col-span-1">{e.period}</p>
              <div className="md:col-span-3 md:pl-14">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-2xl font-medium tracking-[-0.03em] md:text-[2rem]">{e.title}</h3>
                  {i === 0 && <span className="chip !border-accent/50 !text-accent">Current</span>}
                </div>
                <p className="mt-2 text-muted">
                  <span className="text-ink">{e.company}</span> · {e.place}
                </p>
                <ul className="mt-6 max-w-3xl space-y-3">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-4 text-[0.97rem] leading-relaxed text-muted">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-4">
        <Reveal className="md:col-span-1">
          <p className="label flex items-center gap-3">
            <span className="text-accent">+</span> Certifications
          </p>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            B.Sc. Computer Science
            <br />
            Ambrose Alli University
          </p>
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 md:col-span-3 md:ml-14">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={(i % 2) * 0.06} y={14} className="bg-bg">
              <div className="group flex h-full items-center justify-between gap-6 p-6 transition-colors duration-500 hover:bg-surface">
                <div>
                  <p className="font-medium tracking-tight">{c.name}</p>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                </div>
                <span className="label transition-colors duration-300 group-hover:!text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </Reveal>
          ))}
          <div className="hidden items-center bg-bg p-6 sm:flex">
            <p className="serif-accent text-2xl text-muted">Seven and counting.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
