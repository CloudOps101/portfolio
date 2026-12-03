"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { projects, type Project } from "@/lib/data";
import { ArrowUpRight, Eyebrow, Lines, Reveal, SectionHead, spotHandlers } from "./ui";

function ProjectCard({ project, i, wide }: { project: Project; i: number; wide?: boolean }) {
  return (
    <article
      {...spotHandlers()}
      className={`spot group relative flex shrink-0 flex-col rounded-[28px] p-3 ${wide ? "w-[min(58vw,760px)]" : "w-full"}`}
    >
      <Link
        href={`/work/${project.slug}`}
        data-cursor="View"
        aria-label={`${project.title} case study`}
        className="relative block aspect-[16/9] overflow-hidden rounded-[20px] bg-bg-2"
      >
        <Image
          src={project.cover}
          alt={`${project.title} project preview`}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(3,4,11,0.6))]" />
        <div
          className="absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-700 group-hover:opacity-70"
          style={{ background: `radial-gradient(70% 60% at 70% 30%, ${project.accent}, transparent 70%)` }}
        />
        <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[0.65rem] tracking-wider text-soft">
          {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight />
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 px-4 pb-4 pt-6 md:px-5">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="label flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.accent, boxShadow: `0 0 10px ${project.accent}` }} />
              {project.kicker}
            </p>
            <h3 className="mt-3 text-[clamp(1.35rem,2vw,1.75rem)] font-light tracking-[-0.03em]">
              <Link href={`/work/${project.slug}`} className="transition-colors hover:text-cyan">
                {project.title}
              </Link>
            </h3>
          </div>
          <span className="label pt-1">{project.year}</span>
        </div>
        <p className="max-w-xl text-[0.9rem] leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2">
          {project.tags.slice(0, 4).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {project.live && (
            <a
              href={project.live.href}
              target="_blank"
              rel="noreferrer"
              className="ml-auto flex items-center gap-1.5 text-[0.8rem] text-muted transition-colors hover:text-ink"
            >
              Live site <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function HorizontalGallery() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const smoothX = useSpring(x, { stiffness: 140, damping: 30, mass: 0.4 });
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <div ref={section} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <motion.div
          ref={track}
          style={{ x: smoothX }}
          className="flex w-max items-stretch gap-6 pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] pr-[8vw]"
        >
          <div className="flex w-[min(30vw,380px)] shrink-0 flex-col justify-center pr-6">
            <Eyebrow index="02">Selected work</Eyebrow>
            <h2 className="mt-6 text-[clamp(2rem,3.4vw,3.1rem)] font-light leading-[1.1] tracking-[-0.035em]">
              <Lines lines={["Products shipped,", <span key="b" className="serif text-gradient text-[1.1em]">clients retained.</span>]} />
            </h2>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
              Six recent builds across SaaS, e-commerce, mobile and marketing sites. Keep scrolling to explore; open any
              project for the full case study.
            </p>
            <div className="mt-10 flex items-center gap-3">
              <span className="label">Scroll</span>
              <span className="h-px w-16 bg-[linear-gradient(90deg,#a78bfa,transparent)]" />
            </div>
          </div>
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} i={i} wide />
          ))}
        </motion.div>

        <div className="shell mt-8 flex items-center gap-4">
          <span className="label tabular-nums">01</span>
          <div className="h-px flex-1 overflow-hidden bg-white/[0.08]">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-[linear-gradient(90deg,#a78bfa,#67e8f9)]" />
          </div>
          <span className="label tabular-nums">{String(projects.length).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [desktop, setDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="work" className="relative">
      {desktop ? (
        <HorizontalGallery />
      ) : (
        <div className="shell py-28">
          <SectionHead
            index="02"
            label="Selected work"
            title={["Products shipped,", <span key="b" className="serif text-gradient text-[1.1em]">clients retained.</span>]}
            aside="Six recent builds across SaaS, e-commerce, mobile and marketing sites."
          />
          <div className="flex flex-col gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.slug}>
                <ProjectCard project={p} i={i} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
