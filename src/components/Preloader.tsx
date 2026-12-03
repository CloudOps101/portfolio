"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Timer-driven (not rAF) so a throttled or background tab can never get stuck behind it.
    const start = Date.now();
    const duration = 1100;
    const finish = () => {
      window.__booted = true;
      setDone(true);
    };
    const id = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / duration);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p >= 1) {
        clearInterval(id);
        finish();
      }
    }, 30);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-bg p-6 md:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="label flex items-center gap-3">
            <span className="live-dot" /> Opeyemi Ayeni — Portfolio
          </div>
          <div className="flex items-end justify-between">
            <p className="serif-accent text-2xl text-muted md:text-4xl">
              Full-stack, end to end.
            </p>
            <span className="font-sans text-[22vw] font-semibold leading-[0.8] tracking-[-0.06em] text-ink md:text-[13vw]">
              {count}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
