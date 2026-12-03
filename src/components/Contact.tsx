"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { profile } from "@/lib/data";
import { Eyebrow, GitHubIcon, LinkedInIcon, Lines, Magnetic, Reveal } from "./ui";

const EarthGlobe = dynamic(() => import("./EarthGlobe"), { ssr: false });

function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function ResumeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  );
}

const links = [
  { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon, external: false, hue: "167,139,250" },
  { label: "GitHub", href: profile.github, Icon: GitHubIcon, external: true, hue: "226,232,240" },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, external: true, hue: "96,165,250" },
  { label: "Résumé", href: profile.resume, Icon: ResumeIcon, external: true, hue: "103,232,249" },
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

        <ul className="mt-12 flex flex-wrap justify-center gap-4 md:gap-6">
          {links.map(({ label, href, Icon, external, hue }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 24, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Magnetic strength={0.35}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  aria-label={label}
                  className="group flex flex-col items-center gap-3"
                >
                  <span
                    className="ring-gradient relative flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.01))] text-soft backdrop-blur-md transition-all duration-500 group-hover:-translate-y-1 group-hover:text-white md:h-[72px] md:w-[72px]"
                    style={{ ["--hue" as string]: hue }}
                  >
                    <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(circle,rgba(var(--hue),0.35),transparent_70%)] [box-shadow:0_0_40px_-4px_rgba(var(--hue),0.7)]" />
                    <Icon className="relative h-[22px] w-[22px]" />
                  </span>
                  <span className="label !text-[0.62rem] transition-colors duration-300 group-hover:!text-ink">{label}</span>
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
