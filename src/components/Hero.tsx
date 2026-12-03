"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "motion/react";
import { profile, stats } from "@/lib/data";
import { ArrowDown, ArrowUpRight, EASE, Lines, Magnetic } from "./ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [base] = useState(() => (typeof window !== "undefined" && window.__booted ? 0.1 : 1.55));
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0.5, 1], [1, 0]);

  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgba(200,255,62,0.10), transparent 65%)`;

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: base + delay },
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-svh flex-col overflow-hidden pt-28 md:pt-32"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0" />
        <div className="blob absolute -left-[10%] top-[8%] h-[42vw] w-[42vw] rounded-full bg-accent/[0.13]" />
        <div
          className="blob absolute -right-[8%] top-[30%] h-[36vw] w-[36vw] rounded-full bg-[#3b82f6]/[0.14]"
          style={{ animationDelay: "-7s" }}
        />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <motion.div style={{ opacity: fade }} className="shell relative flex flex-1 flex-col">
        <motion.div {...fadeUp(0)} className="flex flex-wrap items-center justify-between gap-4">
          <p className="label flex items-center gap-3 !text-ink">
            <span className="live-dot" />
            Available for new projects
          </p>
          <p className="label">{profile.location} · Open to remote</p>
        </motion.div>

        <div className="relative mt-8 grid flex-1 items-end gap-10 md:mt-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <motion.div style={{ y: titleY }}>
            <motion.p {...fadeUp(0.05)} className="mb-5 text-lg text-muted md:text-xl">
              Hi, I&rsquo;m <span className="text-ink">{profile.name}</span> — senior
            </motion.p>
            <h1 className="text-[clamp(3.4rem,11vw,10.5rem)] font-semibold leading-[0.84] tracking-[-0.055em]">
              <Lines
                onView={false}
                delay={base}
                lines={[
                  <span key="a">Full-Stack</span>,
                  <span key="b" className="flex items-baseline gap-[0.12em]">
                    Developer
                    <span className="inline-block h-[0.13em] w-[0.13em] rounded-full bg-accent" />
                  </span>,
                ]}
              />
            </h1>
            <motion.p
              {...fadeUp(0.45)}
              className="serif-accent mt-5 text-[clamp(1.7rem,4.6vw,4.2rem)] leading-none text-muted"
            >
              with a <span className="text-accent">DevOps</span> backbone.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: 6 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 1.3, ease: EASE, delay: base + 0.25 }}
            style={{ y: portraitY }}
            className="relative mx-auto w-[min(72vw,300px)] lg:mx-0 lg:mb-4 lg:w-[clamp(240px,21vw,340px)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-surface shadow-[0_40px_120px_-30px_rgba(200,255,62,0.25)]">
              <Image
                src="/images/opeyemi.webp"
                alt="Portrait of Opeyemi Ayeni"
                fill
                priority
                sizes="(min-width: 1024px) 340px, 300px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 to-transparent p-4 pt-16">
                <div>
                  <p className="text-sm font-medium">{profile.name}</p>
                  <p className="label mt-1 !text-[0.62rem]">Full-stack · Cloud</p>
                </div>
                <span className="chip !border-white/20 !bg-black/40 !py-1 !text-[0.7rem] backdrop-blur">
                  8+ yrs
                </span>
              </div>
            </div>
            <div className="absolute -left-12 -top-12 hidden h-28 w-28 items-center justify-center rounded-full bg-accent text-black sm:flex">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text className="fill-black font-mono text-[9.4px] uppercase tracking-[0.2em]">
                  <textPath href="#circle">Design · Build · Ship · Scale · </textPath>
                </text>
              </svg>
              <ArrowDown className="h-6 w-6" />
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-10 border-t border-line py-8 md:mt-10 lg:grid-cols-12 lg:items-end">
          <motion.div {...fadeUp(0.6)} className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">
              I design, build and ship web apps, SaaS platforms and e-commerce stores from first
              wireframe to production, on infrastructure I know how to run.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="group flex items-center gap-3 rounded-full bg-accent py-2 pl-6 pr-2 text-sm font-medium text-black"
                >
                  View selected work
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-accent transition-transform duration-500 group-hover:rotate-[-90deg]">
                    <ArrowDown />
                  </span>
                </a>
              </Magnetic>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 rounded-full border border-line px-6 py-[1.05rem] text-sm font-medium transition-colors duration-300 hover:border-ink"
              >
                Download résumé
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-7">
            {stats.map((s, i) => (
              <motion.div key={s.label} {...fadeUp(0.7 + i * 0.08)}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-4xl font-medium tracking-[-0.04em] md:text-5xl">
                    {s.value}
                  </span>
                  <span className="mt-2 block text-sm leading-snug text-muted">{s.label}</span>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}
