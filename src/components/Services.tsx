"use client";

import { motion } from "motion/react";
import { services } from "@/lib/data";
import { TechIcon, type TechKey } from "@/lib/icons";
import { ArrowRight, Reveal, SectionHead, spotHandlers } from "./ui";

const iconRows: Record<string, TechKey[]> = {
  api: ["node", "express", "laravel", "php"],
  commerce: ["shopify", "woocommerce", "stripe", "wordpress"],
  mobile: ["flutter", "ios", "android", "firebase"],
  launch: ["vercel", "aws", "docker", "cloudflare"],
};

function DashboardVisual() {
  const bars = [42, 68, 54, 82, 61, 90, 74, 96, 70, 88];
  return (
    <div className="glass relative overflow-hidden rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[0.6rem] text-muted">app.dashboard</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["Active users", "2,481"],
          ["Mastery", "74%"],
          ["Uptime", "99.9%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white/[0.03] p-2.5 ring-1 ring-white/[0.05]">
            <p className="text-[0.58rem] text-muted">{k}</p>
            <p className="mt-0.5 font-[family-name:var(--font-display)] text-sm font-light">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex h-24 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-t-md bg-[linear-gradient(180deg,#a78bfa,rgba(103,232,249,0.25))]"
            initial={{ height: "8%" }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>
    </div>
  );
}

function ChatVisual() {
  const msgs = [
    { me: false, t: "Hi! How does your No Recovery, No Fee model work?" },
    { me: true, t: "You only pay when we recover funds. Want me to start a service request?" },
  ];
  return (
    <div className="glass flex flex-col gap-2.5 rounded-2xl p-4">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(135deg,#6d5dfc,#22b8d8)] text-[0.6rem]">AI</span>
        <span className="text-[0.72rem] text-soft">Assistant</span>
        <span className="live-dot ml-auto" />
      </div>
      {msgs.map((m, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.7, duration: 0.6 }}
          className={`max-w-[85%] rounded-2xl px-3 py-2 text-[0.72rem] leading-snug ${
            m.me ? "self-start bg-[linear-gradient(120deg,rgba(109,93,252,0.35),rgba(34,184,216,0.25))] text-ink" : "self-end bg-white/[0.06] text-soft"
          }`}
        >
          {m.t}
        </motion.p>
      ))}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 2 }}
        className="flex gap-1 self-start rounded-2xl bg-white/[0.04] px-3 py-2.5"
      >
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="h-1.5 w-1.5 rounded-full bg-soft"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function Card({ s, i, className, visual }: { s: (typeof services)[number]; i: number; className?: string; visual?: React.ReactNode }) {
  return (
    <Reveal delay={(i % 3) * 0.08} className={className}>
      <div {...spotHandlers()} className={`spot flex h-full flex-col rounded-3xl p-7 md:p-8 ${visual ? "gap-8 md:flex-row md:items-center" : ""}`}>
        <div className={`flex flex-1 flex-col ${visual ? "" : "h-full"}`}>
          <span className="font-mono text-[0.7rem] text-violet">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-5 text-[1.3rem] font-light tracking-[-0.02em]">{s.title}</h3>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{s.body}</p>
          {iconRows[s.key] && (
            <div className="mt-auto flex gap-2 pt-8">
              {iconRows[s.key].map((id) => (
                <span key={id} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.035] ring-1 ring-white/[0.06]">
                  <TechIcon id={id} className="h-[18px] w-[18px]" />
                </span>
              ))}
            </div>
          )}
          {visual && (
            <div className="mt-6 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
        {visual && <div className="md:w-[52%]">{visual}</div>}
      </div>
    </Reveal>
  );
}

export default function Services() {
  const by = (k: string) => services.findIndex((s) => s.key === k);
  const c = (k: string) => services[by(k)];

  return (
    <section id="services" className="shell py-28 md:py-40">
      <SectionHead
        index="03"
        label="What I do"
        title={["One developer,", <span key="b">the <span className="serif text-gradient text-[1.1em]">whole</span> product.</span>]}
        aside="From discovery and interface design through front end, APIs and databases to launch and long-term support."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card s={c("saas")} i={by("saas")} className="lg:col-span-2" visual={<DashboardVisual />} />
        <Card s={c("api")} i={by("api")} />
        <Card s={c("commerce")} i={by("commerce")} />
        <Card s={c("ai")} i={by("ai")} className="lg:col-span-2" visual={<ChatVisual />} />
        <Card s={c("mobile")} i={by("mobile")} />
        <Card s={c("launch")} i={by("launch")} />
        <Reveal delay={0.16}>
          <a
            href="#contact"
            className="group relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-3xl bg-[linear-gradient(135deg,rgba(109,93,252,0.35),rgba(34,184,216,0.18))] p-7 ring-1 ring-white/10 md:p-8"
          >
            <div className="orbit-cw absolute -right-16 -top-16 h-48 w-48 rounded-full border border-dashed border-white/20 [--dur:30s]" />
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(103,232,249,0.6),transparent_70%)] blur-xl" />
            <span className="label !text-soft">Have a project?</span>
            <div>
              <p className="font-[family-name:var(--font-display)] text-[1.5rem] font-light leading-snug tracking-[-0.02em]">
                Let&rsquo;s plan it together.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[0.85rem] text-ink">
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
