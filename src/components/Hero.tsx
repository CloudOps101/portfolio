"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile, roles, stats } from "@/lib/data";
import OrbitAvatar from "./OrbitAvatar";
import { ArrowRight, ArrowUpRight, CountUp, DownloadIcon, EASE, GitHubIcon, LinkedInIcon, Lines, Magnetic } from "./ui";

function RoleTyper({ start }: { start: number }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), start * 1000);
    return () => clearTimeout(t);
  }, [start]);

  useEffect(() => {
    if (!ready) return;
    const full = roles[i];
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && text === full) t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && text === "") {
      t = setTimeout(() => {
        setDeleting(false);
        setI((n) => (n + 1) % roles.length);
      }, 250);
    } else
      t = setTimeout(
        () => setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)),
        deleting ? 28 : 55,
      );
    return () => clearTimeout(t);
  }, [text, deleting, i, ready]);

  return (
    <span className="text-ink">
      {text}
      <span className="caret ml-0.5 inline-block h-[1em] w-px translate-y-[0.15em] bg-cyan" />
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [base] = useState(() => (typeof window !== "undefined" && window.__booted ? 0.1 : 2.3));
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0.35, 0.95], [1, 0]);
  const avatarY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.1, ease: EASE, delay: base + d },
  });

  return (
    <section ref={ref} className="relative flex min-h-svh items-center overflow-hidden pb-24 pt-32 lg:pt-28">
      {/* horizon + digital floor */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] [perspective:500px]">
        <div className="grid-floor absolute inset-x-[-50%] bottom-0 h-[160%] origin-bottom [transform:rotateX(72deg)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(143,180,255,0.5),transparent)]" />
        <div className="absolute inset-x-[10%] -top-24 h-48 rounded-[100%] bg-[radial-gradient(ellipse,rgba(124,108,255,0.25),transparent_70%)] blur-2xl" />
      </div>

      <motion.div style={{ opacity }} className="shell relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        <motion.div style={{ y }} className="order-2 lg:order-1">
          <motion.div {...fade(0)}>
            <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-[0.78rem] text-soft">
              <span className="rounded-full bg-[linear-gradient(120deg,#6d5dfc,#22b8d8)] px-2 py-0.5 text-[0.62rem] font-medium uppercase tracking-wider text-white">
                Open
              </span>
              Available for new projects
            </span>
          </motion.div>

          <motion.p {...fade(0.1)} className="mt-8 text-[0.95rem] text-muted">
            Hi, I&rsquo;m <span className="text-ink">{profile.name}</span> — Senior Full-Stack Developer
          </motion.p>

          <h1 className="mt-3 text-[clamp(2.3rem,5vw,4.3rem)] font-extralight leading-[1.08] tracking-[-0.04em]">
            <Lines
              onView={false}
              delay={base + 0.15}
              lines={[
                <span key="a">I build digital</span>,
                <span key="b">
                  products that feel <span className="serif text-gradient pr-1 text-[1.12em]">effortless.</span>
                </span>,
              ]}
            />
          </h1>

          <motion.p {...fade(0.5)} className="mt-6 h-6 font-mono text-[0.85rem] text-muted">
            <span className="text-violet">~/</span> <RoleTyper start={base + 0.8} />
          </motion.p>

          <motion.p {...fade(0.6)} className="mt-6 max-w-lg text-[1rem] leading-relaxed text-soft/90">
            Web apps, SaaS platforms and e-commerce stores designed and engineered end to end, from the first
            Figma frame to a fast, reliable production launch.
          </motion.p>

          <motion.div {...fade(0.7)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" className="btn-primary group">
                Explore my work
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <div className="group/cv inline-flex items-center rounded-full border border-line-2 bg-white/[0.02] transition-colors duration-300 hover:border-violet/60">
              <a
                href={profile.resume}
                download="Opeyemi_Ayeni_Resume.pdf"
                className="group inline-flex items-center gap-2.5 rounded-l-full py-[0.85rem] pl-5 pr-3.5 text-[0.88rem] font-medium text-ink transition-colors duration-300 hover:bg-[rgba(124,108,255,0.08)]"
              >
                <span className="relative flex h-4 w-4 overflow-hidden">
                  <DownloadIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-full" />
                  <DownloadIcon className="absolute inset-0 h-4 w-4 -translate-y-full text-cyan transition-transform duration-500 group-hover:translate-y-0" />
                </span>
                Download CV
              </a>
              <span className="h-5 w-px bg-line-2" />
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                aria-label="View résumé in a new tab"
                title="View résumé"
                className="group inline-flex items-center rounded-r-full py-[0.85rem] pl-3 pr-4 text-muted transition-colors duration-300 hover:bg-[rgba(124,108,255,0.08)] hover:text-ink"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: profile.github, label: "GitHub", Icon: GitHubIcon },
                { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-white/[0.06] hover:text-ink"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl {...fade(0.85)} className="mt-14 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-[family-name:var(--font-display)] text-[1.7rem] font-light tracking-[-0.03em]">
                    <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} delay={base + 0.9 + i * 0.1} />
                  </span>
                  <span className="mt-1 block text-[0.76rem] leading-snug text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div style={{ y: avatarY }} className="order-1 lg:order-2">
          <OrbitAvatar delay={base + 0.1} />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        {...fade(1.2)}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-label="Scroll to about"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border border-white/20 pt-2">
          <span className="scroll-dot h-1.5 w-1 rounded-full bg-cyan" />
        </span>
        <span className="label !text-[0.6rem]">Scroll</span>
      </motion.a>
    </section>
  );
}
