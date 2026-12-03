"use client";

import { TechIcon, tech, type TechKey } from "@/lib/icons";
import { Reveal } from "./ui";

const rowA: TechKey[] = [
  "react", "next", "typescript", "javascript", "node", "express", "laravel", "php",
  "python", "graphql", "tailwind", "vue", "redux", "vite", "flutter", "figma",
];
const rowB: TechKey[] = [
  "postgres", "mongodb", "mysql", "redis", "supabase", "firebase", "prisma", "claude",
  "langchain", "huggingface", "tensorflow", "pytorch", "shopify", "stripe", "vercel", "aws", "docker", "github",
];

function Row({ items, reverse, dur }: { items: TechKey[]; reverse?: boolean; dur: string }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-wrap relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className={`marquee ${reverse ? "rev" : ""}`} style={{ ["--dur" as string]: dur }}>
        {loop.map((id, i) => (
          <div key={`${id}-${i}`} className="group px-2" title={tech[id].name}>
            <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-white/20 group-hover:bg-white/[0.06]">
              <span className="relative flex h-7 w-7 items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-60"
                  style={{ background: tech[id].color }}
                />
                <TechIcon id={id} className="relative h-6 w-6" />
              </span>
              <span className="whitespace-nowrap text-[0.82rem] text-soft transition-colors group-hover:text-ink">
                {tech[id].name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section aria-label="Technologies" className="relative py-16 md:py-20">
      <Reveal>
        <p className="label mb-8 text-center">Technologies I build with — full stack, data &amp; AI</p>
      </Reveal>
      <div className="flex flex-col gap-3">
        <Row items={rowA} dur="60s" />
        <Row items={rowB} reverse dur="70s" />
      </div>
    </section>
  );
}
