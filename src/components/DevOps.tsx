"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { pipeline } from "@/lib/data";
import { Reveal, SectionHead } from "./ui";

const log = [
  ["$ git push origin main", "pipeline triggered on 9f3c2e1"],
  ["docker build -t app:9f3c2e1 .", "image built and layers cached"],
  ["npm run test:ci", "unit and integration suites passed"],
  ["trivy image app:9f3c2e1", "no critical vulnerabilities"],
  ["argocd app sync web --blue-green", "green is healthy, traffic switched"],
  ["watch: latency, errors, saturation", "all signals nominal, rollback armed"],
];

const facts = [
  { big: "40%", small: "faster deployments after re-architecting CI/CD and GitOps at Select Data" },
  { big: "3 clouds", small: "Kubernetes in production on EKS, AKS and GKE with autoscaling" },
  { big: "Zero-downtime", small: "blue-green releases with automated rollbacks on AWS EKS" },
];

export default function DevOps() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(pipeline.length - 1);
      return;
    }
    const id = setInterval(() => setActive((a) => (a + 1) % (pipeline.length + 2)), 1100);
    return () => clearInterval(id);
  }, [inView]);

  const step = Math.min(active, pipeline.length - 1);
  const complete = active >= pipeline.length;

  return (
    <section id="devops" className="relative overflow-hidden border-y border-line bg-surface/60 py-28 md:py-44">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
      <div className="shell relative">
        <SectionHead
          index="04"
          label="DevOps & cloud"
          title={[
            "I also run",
            <span key="b">
              what I <span className="serif-accent text-accent">ship.</span>
            </span>,
          ]}
          aside="Ten years building the pipelines, Kubernetes platforms and cloud infrastructure that production apps run on. It is the foundation behind every product I build."
        />

        <div ref={ref} className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Pipeline */}
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-bg p-7 md:p-10">
              <div className="flex items-center justify-between">
                <p className="label">Delivery pipeline</p>
                <p className="label flex items-center gap-2 !text-ink">
                  <span className="live-dot" />
                  {complete ? "Deployed" : "Running"}
                </p>
              </div>

              <ol className="relative mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-6 xl:gap-x-0">
                <div className="absolute left-0 right-0 top-[19px] hidden h-px bg-line xl:block" />
                <motion.div
                  className="absolute left-0 top-[19px] hidden h-px bg-accent xl:block"
                  animate={{ width: `${(step / (pipeline.length - 1)) * 86 + 4}%` }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
                {pipeline.map((p, i) => {
                  const on = i <= step;
                  return (
                    <li key={p.step} className="relative">
                      <motion.span
                        animate={{
                          backgroundColor: on ? "#c8ff3e" : "#15181b",
                          color: on ? "#08090a" : "#8d9095",
                          scale: i === step && !complete ? 1.12 : 1,
                        }}
                        transition={{ duration: 0.4 }}
                        className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line font-mono text-xs"
                      >
                        {on && (i < step || complete) ? "✓" : String(i + 1).padStart(2, "0")}
                      </motion.span>
                      <p className="mt-4 text-base font-medium tracking-tight">{p.step}</p>
                      <p className="mt-1 text-xs leading-snug text-muted">{p.tool}</p>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.big} className="bg-bg p-5">
                    <p className="text-2xl font-medium tracking-[-0.03em] text-accent">{f.big}</p>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{f.small}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Terminal */}
          <Reveal delay={0.12}>
            <div className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-line bg-[#050607]">
              <div className="flex items-center gap-2 border-b border-line px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="label ml-3 !text-[0.65rem]">deploy.log — illustrative run</span>
              </div>
              <div className="flex-1 space-y-4 p-5 font-mono text-[0.8rem] leading-relaxed md:p-6">
                {log.slice(0, step + 1).map(([cmd, out], i) => (
                  <motion.div
                    key={`${cmd}-${i}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="text-ink">
                      <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>{" "}
                      <span className="text-[#7dd3fc]">›</span> {cmd}
                    </p>
                    <p className="pl-7 text-accent/90">✓ {out}</p>
                  </motion.div>
                ))}
                <p className="text-muted">
                  {complete ? "release complete" : "working"} <span className="caret text-accent">▍</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
