"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { ArrowUpRight, Lines, Magnetic, Reveal } from "./ui";

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time || "--:--"} CT</span>;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const socials = [
    { label: "GitHub", href: profile.github, handle: "CloudOps101" },
    { label: "LinkedIn", href: profile.linkedin, handle: "opeyemi-ayeni" },
    { label: "Résumé", href: profile.resume, handle: "PDF" },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob absolute left-1/2 top-[55%] h-[46vw] w-[70vw] -translate-x-1/2 rounded-full bg-accent/[0.10]" />
      </div>

      <div className="shell relative pt-28 md:pt-44">
        <Reveal>
          <p className="label mb-8 flex items-center gap-3">
            <span className="text-accent">06</span>
            <span className="h-px w-10 bg-line" />
            Contact
          </p>
        </Reveal>
        <h2 className="text-[clamp(3rem,11vw,11rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
          <Lines
            lines={[
              "Have a product",
              <span key="b">
                to <span className="serif-accent font-normal text-accent">build?</span>
              </span>,
            ]}
          />
        </h2>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="max-w-lg text-lg leading-relaxed text-muted">
              Tell me what you are building and I will come back with clear next steps, a realistic
              timeline and an honest view of scope.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="Email"
                  className="group flex items-center gap-4 rounded-full bg-accent py-2.5 pl-7 pr-2.5 text-base font-medium text-black md:text-lg"
                >
                  <span className="break-all">{profile.email}</span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-accent transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={copy}
                className="rounded-full border border-line px-6 py-4 text-sm font-medium transition-colors duration-300 hover:border-ink"
              >
                {copied ? "Copied ✓" : "Copy email"}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-5">
            <ul className="border-t border-line">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-line py-5 transition-[padding] duration-500 hover:px-3"
                  >
                    <span className="text-xl font-medium tracking-tight">{s.label}</span>
                    <span className="flex items-center gap-3 text-sm text-muted transition-colors group-hover:text-accent">
                      {s.handle}
                      <ArrowUpRight />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-line py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {2026} {profile.fullName}
          </p>
          <p className="flex items-center gap-3">
            <span className="live-dot" />
            {profile.location} · <LocalTime />
          </p>
          <button
            type="button"
            onClick={() =>
              window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="text-left transition-colors hover:text-ink md:text-right"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
