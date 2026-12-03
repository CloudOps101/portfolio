"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** One continuous hand-drawn stroke spelling "loading", ending in a flourish. */
const WORD_PATH = `M18 198
C 60 182, 98 128, 104 82 C 108 50, 90 40, 81 62 C 70 92, 64 152, 72 178
C 78 196, 100 190, 112 168 C 118 150, 128 134, 142 133 C 158 132, 162 156, 152 174
C 143 190, 118 188, 118 168 C 118 150, 132 136, 150 140 C 158 142, 164 146, 172 143
C 182 132, 200 128, 212 134 C 198 128, 178 138, 176 160 C 174 182, 196 188, 206 172
C 212 160, 214 146, 214 134 C 212 156, 210 176, 218 183 C 226 190, 238 182, 244 170
C 250 150, 262 133, 276 133 C 258 128, 242 144, 242 163 C 242 184, 262 188, 272 172
C 280 156, 282 112, 288 82 C 292 60, 300 44, 305 46 C 310 50, 300 110, 296 158
C 294 182, 304 190, 316 174 C 322 160, 326 144, 328 134 C 326 154, 322 172, 328 182
C 334 190, 348 182, 352 170 C 356 152, 358 140, 360 134 C 362 152, 360 170, 358 184
C 364 156, 378 134, 392 134 C 406 134, 402 160, 404 174 C 406 188, 420 186, 428 172
C 434 150, 448 133, 462 133 C 444 128, 430 146, 430 164 C 430 184, 452 188, 462 170
C 468 158, 470 146, 470 133 C 470 172, 470 210, 462 234 C 454 254, 424 256, 418 238
C 412 220, 446 202, 486 194 C 530 186, 560 192, 584 176 C 598 166, 606 152, 610 140`;

const DURATION = 2800;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    window.__lenis?.stop();
    // Timer-driven so a throttled background tab can never get stuck behind the loader.
    const start = Date.now();
    const id = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / DURATION);
      setProgress(1 - Math.pow(1 - p, 2.2));
      if (p >= 1) {
        clearInterval(id);
        setTimeout(() => {
          window.__booted = true;
          setDone(true);
          window.__lenis?.start();
        }, 250);
      }
    }, 30);
    return () => clearInterval(id);
  }, []);

  const fill = 1000 - progress * 1000;
  const pct = Math.round(progress * 100);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#03040b]"
          exit={{ opacity: 0, filter: "blur(14px)", scale: 1.08 }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(76,47,209,0.2),transparent_62%)]" />

          <div role="status" aria-label={`Loading ${pct}%`} className="relative w-[min(86vw,640px)]">
            <svg viewBox="0 0 640 270" className="w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="pipe-wall" x1="0" y1="0" x2="640" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#8b7bff" />
                  <stop offset="0.5" stopColor="#7aa2ff" />
                  <stop offset="1" stopColor="#5fe3f5" />
                </linearGradient>
                <linearGradient id="pipe-fluid" x1="0" y1="0" x2="640" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#c4b5fd" />
                  <stop offset="0.55" stopColor="#93c5fd" />
                  <stop offset="1" stopColor="#67e8f9" />
                </linearGradient>
                <filter id="pipe-glow" x="-20%" y="-40%" width="140%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="pipe-halo" x="-20%" y="-40%" width="140%" height="180%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
              </defs>

              {/* soft halo around the conduit */}
              <motion.path
                d={WORD_PATH}
                pathLength={1000}
                fill="none"
                stroke="url(#pipe-wall)"
                strokeWidth={22}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#pipe-halo)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.18 }}
                transition={{ duration: 1.2 }}
              />

              {/* pipe walls: a bright tube with a dark hollow core */}
              <motion.path
                d={WORD_PATH}
                pathLength={1000}
                fill="none"
                stroke="url(#pipe-wall)"
                strokeWidth={13}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1000"
                initial={{ strokeDashoffset: 1000, opacity: 0.35 }}
                animate={{ strokeDashoffset: 0, opacity: 0.6 }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.path
                d={WORD_PATH}
                pathLength={1000}
                fill="none"
                stroke="#05061a"
                strokeWidth={9.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1000"
                initial={{ strokeDashoffset: 1000 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />

              {/* fluid filling the conduit with load progress */}
              <path
                d={WORD_PATH}
                pathLength={1000}
                fill="none"
                stroke="url(#pipe-fluid)"
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1000"
                strokeDashoffset={fill}
                filter="url(#pipe-glow)"
                opacity={0.95}
              />

              {/* particles drifting through the pipe */}
              <path
                d={WORD_PATH}
                pathLength={1000}
                fill="none"
                stroke="#ffffff"
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray="0.6 14"
                className="pipe-particles"
                opacity={0.55}
              />

              {/* bright pulse racing through the conduit */}
              <path
                d={WORD_PATH}
                pathLength={1000}
                fill="none"
                stroke="#ffffff"
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray="70 930"
                className="pipe-pulse"
                filter="url(#pipe-glow)"
              />

              {/* the dot of the i, lit once the fluid reaches it */}
              <circle cx="331" cy="110" r="7" fill="none" stroke="url(#pipe-wall)" strokeWidth="2" opacity="0.6" />
              <circle
                cx="331"
                cy="110"
                r="4.5"
                fill="#c4d4ff"
                filter="url(#pipe-glow)"
                style={{ opacity: progress > 0.52 ? 1 : 0.08, transition: "opacity 0.5s" }}
              />
            </svg>
          </div>

          <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-4">
            <div className="h-px w-48 overflow-hidden bg-white/[0.08]">
              <div className="h-full bg-[linear-gradient(90deg,#a78bfa,#67e8f9)]" style={{ width: `${pct}%` }} />
            </div>
            <p className="label tabular-nums">
              {String(pct).padStart(3, "0")} <span className="mx-2 text-white/20">/</span> Opeyemi Ayeni
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
