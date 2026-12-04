"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { profile } from "@/lib/data";
import { EASE } from "./ui";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "experience", label: "Experience" },
];

function NavInner() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400);
    setScrolled(v > 40);
  });

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  useEffect(() => {
    if (!home) return;
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  const Anchor = ({ id, children, className, ...rest }: { id: string; children: React.ReactNode; className?: string } & React.HTMLAttributes<HTMLAnchorElement>) =>
    home ? (
      <a href={`#${id}`} className={className} onClick={() => setOpen(false)} {...rest}>
        {children}
      </a>
    ) : (
      <Link href={`/#${id}`} className={className} onClick={() => setOpen(false)} {...rest}>
        {children}
      </Link>
    );

  const pill = hover ?? active;

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[60] h-px w-full origin-left bg-[linear-gradient(90deg,#a78bfa,#67e8f9)] shadow-[0_0_10px_rgba(103,232,249,0.8)]"
        style={{ scaleX: progress }}
      />
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: "-120%" }}
        animate={{ y: hidden && !open ? "-120%" : "0%" }}
        transition={{ duration: 0.7, ease: EASE, delay: typeof window !== "undefined" && window.__booted ? 0 : 2.6 }}
      >
        <div className="shell flex items-center justify-between pt-4 md:pt-5">
          <Link href="/" className="group flex items-center gap-3" aria-label="Home">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full">
              <span className="orbit-cw absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#a78bfa,#67e8f9,transparent_70%,#a78bfa)] [--dur:6s]" />
              <span className="absolute inset-[1.5px] rounded-full bg-bg" />
              <span className="relative font-[family-name:var(--font-display)] text-[0.72rem] font-medium tracking-wide">OA</span>
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-[0.85rem] font-medium">{profile.name}</span>
              <span className="text-[0.7rem] text-muted">Full-Stack Developer</span>
            </span>
          </Link>

          <nav
            className={`hidden items-center rounded-full p-1 transition-all duration-500 lg:flex ${scrolled ? "glass shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" : "border border-transparent"}`}
            onMouseLeave={() => setHover(null)}
          >
            {links.map((l) => (
              <Anchor
                key={l.id}
                id={l.id}
                onMouseEnter={() => setHover(l.id)}
                className={`relative rounded-full px-4 py-2 text-[0.82rem] transition-colors duration-300 ${pill === l.id ? "text-ink" : "text-muted"}`}
              >
                {pill === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </Anchor>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Anchor id="contact" className="btn-primary !hidden !px-5 !py-2.5 !text-[0.8rem] sm:!inline-flex">
              Let&rsquo;s talk
            </Anchor>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="glass relative flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg/95 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <nav className="flex flex-col">
              {[...links, { id: "contact", label: "Contact" }].map((l, i) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.8, ease: EASE }}
                  className="border-b border-line"
                >
                  <Anchor id={l.id} className="flex items-baseline justify-between py-4 font-[family-name:var(--font-display)] text-3xl font-light">
                    {l.label}
                    <span className="label">0{i + 1}</span>
                  </Anchor>
                </motion.div>
              ))}
            </nav>
            <div className="flex gap-6 text-sm text-muted">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.resume} download="Opeyemi_Ayeni_Resume.pdf">Download CV</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Nav() {
  return (
    <Suspense fallback={null}>
      <NavInner />
    </Suspense>
  );
}
