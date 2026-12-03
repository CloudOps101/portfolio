"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { profile } from "@/lib/data";
import { EASE } from "./ui";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "devops", label: "DevOps" },
  { id: "experience", label: "Experience" },
];

function NavInner() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 300);
  });

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const Anchor = ({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) =>
    home ? (
      <a href={`#${id}`} className={className} onClick={() => setOpen(false)}>
        {children}
      </a>
    ) : (
      <Link href={`/#${id}`} className={className} onClick={() => setOpen(false)}>
        {children}
      </Link>
    );

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-accent"
        style={{ scaleX: progress }}
      />
      <motion.header
        className="fixed inset-x-0 top-0 z-40"
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="shell flex items-center justify-between pt-4 md:pt-6">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-full border border-line bg-bg/60 py-2 pl-2 pr-4 backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-black transition-transform duration-500 group-hover:rotate-[360deg]">
              OA
            </span>
            <span className="text-sm font-medium tracking-tight">{profile.name}</span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-line bg-bg/60 p-1.5 backdrop-blur-xl lg:flex">
            {links.map((l) => (
              <Anchor
                key={l.id}
                id={l.id}
                className="rounded-full px-4 py-2 text-sm text-muted transition-colors duration-300 hover:bg-white/[0.06] hover:text-ink"
              >
                {l.label}
              </Anchor>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Anchor
              id="contact"
              className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-black transition-colors duration-300 hover:bg-accent sm:flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-black" />
              Let&rsquo;s talk
            </Anchor>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg/60 backdrop-blur-xl lg:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
              />
              <span
                className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col justify-between bg-bg px-5 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col">
              {[...links, { id: "contact", label: "Contact" }].map((l, i) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: EASE }}
                  className="border-b border-line"
                >
                  <Anchor id={l.id} className="flex items-baseline justify-between py-4 text-4xl font-medium tracking-tight">
                    {l.label}
                    <span className="label">0{i + 1}</span>
                  </Anchor>
                </motion.div>
              ))}
            </nav>
            <div className="flex gap-6 text-sm text-muted">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>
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
