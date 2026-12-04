"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { profile } from "@/lib/data";
import { Eyebrow, GitHubIcon, LinkedInIcon, Lines, Magnetic, Reveal } from "./ui";

const EarthGlobe = dynamic(() => import("./EarthGlobe"), { ssr: false });

// Solid glyphs so all four marks share the weight of the GitHub and LinkedIn logos.
function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v.32l-10 6.1-10-6.1V6.5Zm0 2.66v8.34A2.5 2.5 0 0 0 4.5 20h15a2.5 2.5 0 0 0 2.5-2.5V9.16l-9.48 5.78a1 1 0 0 1-1.04 0L2 9.16Z" />
    </svg>
  );
}

function ResumeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" fillRule="evenodd" aria-hidden>
      <path d="M6.5 2H14l6 6v11.5A2.5 2.5 0 0 1 17.5 22h-11A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Zm7 1.8V8.5h4.7L13.5 3.8ZM8 12.4v1.7h8v-1.7H8Zm0 3.6v1.7h5.5V16H8Z" />
    </svg>
  );
}

const links = [
  { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon, external: false, hue: "167,139,250" },
  { label: "GitHub", href: profile.github, Icon: GitHubIcon, external: true, hue: "226,232,240" },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, external: true, hue: "96,165,250" },
  { label: "Résumé", href: profile.resume, Icon: ResumeIcon, external: false, download: true, hue: "103,232,249" },
];

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden pt-28 md:pt-40">
      <div className="shell relative z-10 text-center">
        <Reveal>
          <Eyebrow index="07">Contact</Eyebrow>
        </Reveal>
        <h2 className="mx-auto mt-7 max-w-4xl text-[clamp(2.3rem,5.4vw,4.4rem)] font-extralight leading-[1.06] tracking-[-0.04em]">
          <Lines lines={["Have a product in mind?", <span key="b">Let&rsquo;s make it <span className="serif text-gradient text-[1.1em]">stellar.</span></span>]} />
        </h2>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-7 max-w-lg text-[1rem] leading-relaxed text-muted">
            Tell me what you are building. I&rsquo;ll come back with clear next steps, a realistic timeline and an honest view of scope.
        </p>
        </Reveal>

        <ul className="mt-14 flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-10 md:gap-x-16">
          {links.map(({ label, href, Icon, external, hue, ...rest }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Magnetic strength={0.4}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  {...("download" in rest ? { download: "Opeyemi_Ayeni_Resume.pdf" } : {})}
                  aria-label={"download" in rest ? "Download résumé (PDF)" : label}
                  className="group relative flex flex-col items-center gap-4 py-1 sm:px-2"
                  style={{ ["--hue" as string]: hue }}
                >
                  {/* light bloom behind the bare icon */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-[18px] h-20 w-20 -translate-x-1/2 -translate-y-1/2 scale-50 rounded-full opacity-0 blur-xl transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 [background:radial-gradient(circle,rgba(var(--hue),0.55),transparent_70%)]"
                  />
                  <Icon className="relative h-9 w-9 text-soft transition-all duration-500 [filter:drop-shadow(0_0_0_rgba(var(--hue),0))] group-hover:-translate-y-1 group-hover:text-white group-hover:[filter:drop-shadow(0_0_10px_rgba(var(--hue),0.9))]" />
                  <span className="label relative !text-[0.6rem] transition-colors duration-300 group-hover:!text-ink">{label}</span>
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(var(--hue),0.9),transparent)] transition-all duration-500 group-hover:w-full"
                  />
                </a>
              </Magnetic>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* digital Earth rising over the horizon */}
      <div className="relative z-0 -mt-4 md:-mt-10">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[18%] mx-auto h-40 w-[70%] rounded-[100%] bg-[radial-gradient(ellipse,rgba(124,108,255,0.35),transparent_70%)] blur-3xl" />
        <div className="relative left-1/2 h-[max(300px,min(64vw,560px))] w-[max(560px,min(140vw,1100px))] -translate-x-1/2 overflow-hidden [mask-image:linear-gradient(180deg,#000_70%,transparent)]">
          <div className="absolute left-0 top-0 w-full">
            <EarthGlobe />
          </div>
        </div>
        <p className="pointer-events-none absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/[0.07] bg-bg/60 px-4 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.24em] text-muted backdrop-blur-md">
          <span aria-hidden>←</span> Drag to spin the globe <span aria-hidden>→</span>
        </p>
      </div>

      <div className="shell relative z-10">
        <div className="flex flex-col items-center gap-4 border-t border-white/[0.06] py-8 text-[0.8rem] text-muted md:flex-row md:justify-between">
          <p>© 2026 {profile.fullName}</p>
          <p className="flex items-center gap-2.5">
            <span className="live-dot" /> {profile.location} · Open to remote work
        </p>
          <button
            type="button"
            onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="transition-colors hover:text-ink"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
