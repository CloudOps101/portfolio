"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { projects, type Project } from "@/lib/data";
import { ArrowUpRight, SectionHead } from "./ui";

function Card({
  project,
  i,
  total,
  progress,
  stacked,
}: {
  project: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  const target = 1 - (total - 1 - i) * 0.035;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  const dim = useTransform(progress, [i / total, (i + 1) / total], [0, i === total - 1 ? 0 : 0.35]);

  return (
    <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
      <motion.article
        style={stacked ? { scale, top: `calc(${i * 14}px + 2vh)` } : undefined}
        className="relative w-full origin-top overflow-hidden rounded-[28px] border border-line bg-surface lg:h-[min(74vh,640px)]"
      >
        <div className="grid h-full lg:grid-cols-[0.7fr_1.3fr]">
          <div className="order-2 flex flex-col justify-between gap-10 p-7 md:p-10 lg:order-1">
            <div className="flex items-center justify-between">
              <span className="label flex items-center gap-3">
                <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} />
                {project.kicker}
              </span>
              <span className="label shrink-0 whitespace-nowrap pl-4">
                {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>

            <div>
              <h3 className="text-[clamp(2rem,3.1vw,3.2rem)] font-medium leading-[0.98] tracking-[-0.04em]">
                <Link href={`/work/${project.slug}`} className="transition-opacity hover:opacity-70">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{project.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/work/${project.slug}`}
                className="group flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-sm font-medium text-black transition-colors duration-300 hover:bg-accent"
              >
                Read case study
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight />
                </span>
              </Link>
              {project.live && (
                <a
                  href={project.live.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  {project.live.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              <span className="label ml-auto hidden xl:block">{project.year}</span>
            </div>
          </div>

          <Link
            href={`/work/${project.slug}`}
            data-cursor="View"
            aria-label={`${project.title} case study`}
            className="group relative order-1 flex items-center p-3 md:p-4 lg:order-2 lg:h-full lg:p-6 lg:pl-0"
          >
            <div
              className="absolute inset-0 opacity-[0.16] transition-opacity duration-700 group-hover:opacity-30"
              style={{ background: `radial-gradient(80% 70% at 70% 50%, ${project.accent}, transparent 70%)` }}
            />
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] lg:aspect-auto lg:h-full">
              <Image
                src={project.cover}
                alt={`${project.title} project preview`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
          </Link>
        </div>
        {stacked && (
          <motion.div
            aria-hidden
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        )}
      </motion.article>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const [stacked, setStacked] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="work" className="shell pt-28 md:pt-44">
      <SectionHead
        index="02"
        label="Selected work"
        title={[
          "Products shipped,",
          <span key="b">
            <span className="serif-accent text-accent">clients</span> retained.
          </span>,
        ]}
        aside="Six recent builds across SaaS, e-commerce, mobile and marketing sites. Each one has a full case study."
      />
      <div ref={ref} className="flex flex-col gap-8 lg:gap-0">
        {projects.map((p, i) => (
          <Card key={p.slug} project={p} i={i} total={projects.length} progress={scrollYProgress} stacked={stacked} />
        ))}
      </div>
    </section>
  );
}
