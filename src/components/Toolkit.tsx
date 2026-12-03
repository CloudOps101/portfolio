"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { toolkit } from "@/lib/data";
import { TechIcon, tech } from "@/lib/icons";
import { Reveal, SectionHead } from "./ui";

export default function Toolkit() {
  const [tab, setTab] = useState(0);
  const group = toolkit[tab];

  return (
    <section id="toolkit" className="shell py-12 md:py-16">
      <SectionHead
        center
        index="04"
        label="Toolkit"
        title={[<span key="a">The stack behind <span className="serif text-gradient text-[1.1em]">every build.</span></span>]}
      />

      <Reveal>
        <div role="tablist" aria-label="Technology categories" className="glass mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-3xl p-1.5 sm:rounded-full">
          {toolkit.map((g, i) => (
            <button
              key={g.group}
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={`relative rounded-full px-4 py-2 text-[0.8rem] transition-colors duration-300 ${tab === i ? "text-ink" : "text-muted hover:text-soft"}`}
            >
              {tab === i && (
                <motion.span
                  layoutId="tool-tab"
                  className="absolute inset-0 rounded-full bg-[linear-gradient(120deg,rgba(109,93,252,0.45),rgba(34,184,216,0.3))] ring-1 ring-white/15"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{g.group}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-12 min-h-[220px] max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.ul
            key={group.group}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{ show: { transition: { staggerChildren: 0.05 } }, exit: { transition: { staggerChildren: 0.02 } } }}
          >
            {group.items.map((id) => (
              <motion.li
                key={id}
                variants={{
                  hidden: { opacity: 0, y: 16, scale: 0.95, filter: "blur(6px)" },
                  show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                  exit: { opacity: 0, y: -8, filter: "blur(4px)", transition: { duration: 0.2 } },
                }}
                className="group glass relative flex items-center gap-3 overflow-hidden rounded-2xl px-4 py-4 transition-colors duration-500 hover:border-white/20"
              >
                <span
                  className="absolute -left-6 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: tech[id].color }}
                />
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/[0.06]">
                  <TechIcon id={id} className="h-5 w-5" />
                </span>
                <span className="relative text-[0.85rem] text-soft transition-colors group-hover:text-ink">{tech[id].name}</span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
