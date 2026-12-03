import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import { ArrowRight, ArrowUpRight, Eyebrow, Lines, ParallaxMedia, Reveal } from "@/components/ui";
import { projects } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title} case study`, description: project.summary };
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const built = project.role.startsWith("Team") ? "What we built" : "What I built";

  return (
    <>
      <main>
        <header className="shell pt-36 md:pt-44">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <Link href="/#work" className="group flex items-center gap-2 text-[0.82rem] text-muted transition-colors hover:text-ink">
                <ArrowRight className="h-4 w-4 rotate-180 transition-transform duration-500 group-hover:-translate-x-1" />
                All projects
              </Link>
              <Eyebrow>{project.kicker}</Eyebrow>
            </div>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-[clamp(2.4rem,5.6vw,4.6rem)] font-extralight leading-[1.04] tracking-[-0.045em]">
                <Lines onView={false} delay={0.1} lines={[project.title]} />
              </h1>
              <Reveal delay={0.25}>
                <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-soft/90">{project.intro}</p>
              </Reveal>
              {project.live && (
                <Reveal delay={0.35}>
                  <a href={project.live.href} target="_blank" rel="noreferrer" className="btn-primary group mt-8">
                    Visit {project.live.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                  </a>
                </Reveal>
              )}
            </div>
            <Reveal delay={0.4} className="lg:col-span-5">
              <dl className="glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl">
                {[...project.meta, { label: "Role", value: project.role }, { label: "Year", value: project.year }]
                  .filter((m, i, arr) => arr.findIndex((x) => x.label === m.label) === i)
                  .slice(0, 6)
                  .map((m) => (
                    <div key={m.label} className="bg-bg/40 p-5">
                      <dt className="label">{m.label}</dt>
                      <dd className="mt-2 text-[0.9rem] text-soft">{m.value}</dd>
                    </div>
                  ))}
              </dl>
            </Reveal>
          </div>
        </header>

        <div className="shell mt-16 md:mt-20">
          <Reveal>
            <div className="ring-gradient relative rounded-[30px] p-2 shadow-[0_40px_120px_-40px_rgba(124,108,255,0.6)]">
              <ParallaxMedia className="relative aspect-[16/10] rounded-[24px] md:aspect-[16/8]" amount={5}>
                <div className="relative h-full w-full">
                  <Image src={project.cover} alt={`${project.title} preview`} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
                </div>
              </ParallaxMedia>
            </div>
          </Reveal>
        </div>

        <section className="shell grid gap-6 py-24 md:grid-cols-2 md:py-32">
          {[
            { k: "The challenge", v: project.challenge },
            { k: "The solution", v: project.solution },
          ].map((b, i) => (
            <Reveal key={b.k} delay={i * 0.1}>
              <div className="glass h-full rounded-3xl p-8 md:p-10">
                <p className="label flex items-center gap-3">
                  <span className="font-mono text-violet">0{i + 1}</span>
                  {b.k}
                </p>
                <p className="mt-6 text-[1rem] leading-[1.75] text-soft/85">{b.v}</p>
              </div>
            </Reveal>
          ))}
        </section>

        <section className="shell pb-24 md:pb-32">
          <h2 className="mb-12 text-[clamp(1.9rem,3.6vw,3rem)] font-light tracking-[-0.035em]">
            <Lines lines={[<span key="a">{built.split(" ").slice(0, 2).join(" ")} <span className="serif text-gradient text-[1.1em]">{built.split(" ")[2]}</span></span>]} />
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.06} y={16}>
                <div className="glass h-full rounded-3xl p-6 transition-colors duration-500 hover:border-white/20">
                  <span className="font-mono text-[0.7rem] text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-[1.02rem] font-normal tracking-[-0.01em]">{f.title}</h3>
                  <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {project.gallery && (
          <section className="shell grid gap-4 pb-24 md:grid-cols-2 md:pb-32">
            {project.gallery.map((src, i) => (
              <Reveal key={src} delay={i * 0.1}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-3xl ring-1 ring-white/10">
                  <Image src={src} alt={`${project.title} screen ${i + 1}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </section>
        )}

        <section className="shell grid gap-6 pb-24 md:pb-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="glass h-full rounded-3xl p-8">
              <p className="label">Technology</p>
              <dl className="mt-6 divide-y divide-line">
                {project.tech.map((t) => (
                  <div key={t.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                    <dt className="text-[0.8rem] text-muted">{t.label}</dt>
                    <dd className="text-[0.88rem] text-soft">{t.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-3xl bg-[linear-gradient(135deg,rgba(109,93,252,0.22),rgba(34,184,216,0.1))] p-8 ring-1 ring-white/10 md:p-10">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(103,232,249,0.3),transparent_70%)] blur-2xl" />
              <p className="label relative">The result</p>
              <p className="relative mt-6 font-[family-name:var(--font-display)] text-[clamp(1.25rem,2.2vw,1.7rem)] font-light leading-[1.5] tracking-[-0.02em]">
                {project.result}
              </p>
            </div>
          </Reveal>
        </section>

        <Link href={`/work/${next.slug}`} data-cursor="Next" className="group relative block overflow-hidden border-y border-white/[0.06]">
          <Image src={next.cover} alt="" fill sizes="100vw" className="object-cover opacity-0 blur-sm transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-20 group-hover:blur-0" />
          <div className="shell relative flex flex-col gap-4 py-20 md:py-28">
            <p className="label">Next project</p>
            <p className="flex items-center gap-5 font-[family-name:var(--font-display)] text-[clamp(2rem,5.5vw,4.4rem)] font-extralight leading-none tracking-[-0.045em]">
              {next.title}
              <ArrowUpRight className="h-[0.55em] w-[0.55em] shrink-0 text-cyan transition-transform duration-700 group-hover:rotate-45" />
            </p>
          </div>
        </Link>
      </main>
      <Contact />
    </>
  );
}
