"use client";

import { services, stack } from "@/lib/data";
import { ArrowUpRight, Reveal, SectionHead } from "./ui";

export default function Services() {
  return (
    <section id="services" className="shell py-28 md:py-44">
      <SectionHead
        index="03"
        label="What I deliver"
        title={[
          "One developer,",
          <span key="b">
            the <span className="serif-accent text-accent">whole</span> stack.
          </span>,
        ]}
        aside="From discovery and UI/UX in Figma through front end, APIs, databases, deployment and long-term support."
      />

      <ul className="border-t border-line">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.04} y={16}>
              <div className="group relative overflow-hidden border-b border-line">
                <div className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                <div className="relative grid gap-4 px-1 py-8 transition-[padding,color] duration-500 group-hover:px-5 group-hover:text-black md:grid-cols-12 md:items-center md:py-10">
                  <span className="label transition-colors duration-500 group-hover:!text-black/60 md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-medium tracking-[-0.03em] md:col-span-4 md:text-[2rem]">
                    {s.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-muted transition-colors duration-500 group-hover:text-black/75 md:col-span-4">
                    {s.body}
                  </p>
                  <div className="flex flex-wrap gap-1.5 md:col-span-3 md:justify-end">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="chip !text-[0.72rem] transition-colors duration-500 group-hover:!border-black/25 group-hover:!text-black"
                      >
                        {t}
                      </span>
                    ))}
                    <ArrowUpRight className="ml-2 hidden h-6 w-6 self-center opacity-0 transition-all duration-500 group-hover:opacity-100 xl:block" />
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-24 md:mt-36">
        <Reveal>
          <p className="label mb-8 flex items-center gap-3">
            <span className="text-accent">+</span> Toolbox
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-accent/40">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium tracking-tight">{g.group}</h3>
                  <span className="label">{String(g.items.length).padStart(2, "0")}</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className="chip transition-colors duration-300 hover:!border-accent hover:!text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
