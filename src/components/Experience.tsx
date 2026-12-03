"use client";

import { certifications, experience } from "@/lib/data";
import { Reveal, SectionHead, spotHandlers } from "./ui";

export default function Experience() {
  const [lead, ...earlier] = experience;

  return (
    <section id="experience" className="shell py-28 md:py-40">
      <SectionHead
        index="06"
        label="Experience"
        title={["Eight years of", <span key="b" className="serif text-gradient text-[1.1em]">shipping products.</span>]}
      />

      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <div {...spotHandlers()} className="spot h-full rounded-3xl p-7 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="label">{lead.period}</p>
                <h3 className="mt-4 text-[clamp(1.5rem,2.4vw,2rem)] font-light tracking-[-0.03em]">{lead.title}</h3>
                <p className="mt-2 text-[0.9rem] text-muted">
                  <span className="text-soft">{lead.company}</span> · {lead.place}
                </p>
              </div>
              <span className="chip !border-emerald-400/30 !text-emerald-300">
                <span className="live-dot" /> Current
              </span>
            </div>
            <ul className="mt-8 space-y-4">
              {lead.points.map((p) => (
                <li key={p} className="flex gap-4 text-[0.92rem] leading-relaxed text-soft/85">
                  <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[linear-gradient(135deg,#a78bfa,#67e8f9)]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4">
          <div {...spotHandlers()} className="spot flex h-full flex-col rounded-3xl p-7 md:p-8">
            <p className="label">Earlier · Engineering foundation</p>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">
              Infrastructure and systems roles that taught me how production software stays fast and online.
            </p>
            <ul className="mt-6 divide-y divide-line">
              {earlier.map((e) => (
                <li key={e.company} className="py-4">
                  <p className="text-[0.92rem] text-ink">{e.title}</p>
                  <p className="mt-1 flex justify-between gap-3 text-[0.8rem] text-muted">
                    <span>{e.company}</span>
                    <span className="whitespace-nowrap font-mono text-[0.7rem]">{e.period}</span>
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-auto border-t border-line pt-5">
              <p className="label">Education</p>
              <p className="mt-2 text-[0.88rem] text-soft">B.Sc. Computer Science · Ambrose Alli University</p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10">
          <p className="label mb-5">Certifications</p>
          <div className="flex flex-wrap gap-2.5">
            {certifications.map((c) => (
              <span key={c.name} className="glass group flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-[0.8rem] text-soft transition-colors hover:border-white/20 hover:text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(109,93,252,0.5),rgba(34,184,216,0.4))] text-[0.6rem]">
                  ✓
                </span>
                {c.name}
                <span className="text-muted">· {c.issuer}</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
