import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import { ArrowUpRight, Lines, ParallaxMedia, Reveal } from "@/components/ui";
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

  return (
    <>
      <main>
        <header className="shell pt-36 md:pt-48">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <Link href="/#work" className="label transition-colors hover:!text-ink">
                ← All work
              </Link>
              <p className="label flex items-center gap-3">
                <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} />
                {project.kicker}
              </p>
            </div>
          </Reveal>
          <h1 className="text-[clamp(2.8rem,9.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
            <Lines onView={false} delay={0.15} lines={project.title.split(" ").length > 2 ? splitTitle(project.title) : [project.title]} />
          </h1>

          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
            <Reveal delay={0.3} className="md:col-span-6">
              <p className="text-xl leading-relaxed text-ink/90 md:text-2xl md:leading-[1.4]">{project.intro}</p>
              {project.live && (
                <a
                  href={project.live.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-accent py-2 pl-6 pr-2 text-sm font-medium text-black"
                >
                  Visit {project.live.label}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-accent transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight />
                  </span>
                </a>
              )}
            </Reveal>
            <Reveal delay={0.4} className="md:col-span-5 md:col-start-8">
              <dl className="grid grid-cols-2 border-t border-line">
                {[...project.meta, { label: "Role", value: project.role }].map((m) => (
                  <div key={m.label} className="border-b border-line py-4 pr-4">
                    <dt className="label">{m.label}</dt>
                    <dd className="mt-2 text-[0.95rem]">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </header>

        <div className="shell mt-16 md:mt-24">
          <ParallaxMedia className="relative aspect-[16/10] rounded-[28px] border border-line md:aspect-[16/8]" amount={6}>
            <div className="relative h-full w-full">
              <Image
                src={project.cover}
                alt={`${project.title} preview`}
                fill
                priority
                sizes="(min-width: 1440px) 1360px, 100vw"
                className="object-cover"
              />
            </div>
          </ParallaxMedia>
        </div>

        <section className="shell grid gap-12 py-24 md:grid-cols-2 md:gap-20 md:py-36">
          {[
            { k: "The challenge", v: project.challenge },
            { k: "The solution", v: project.solution },
          ].map((b, i) => (
            <Reveal key={b.k} delay={i * 0.1}>
              <p className="label mb-6 flex items-center gap-3">
                <span className="text-accent">0{i + 1}</span>
                <span className="h-px w-10 bg-line" />
                {b.k}
              </p>
              <p className="text-lg leading-relaxed text-muted md:text-xl md:leading-[1.55]">{b.v}</p>
            </Reveal>
          ))}
        </section>

        <section className="shell pb-24 md:pb-36">
          <h2 className="mb-12 text-[clamp(2.2rem,5.5vw,4.8rem)] font-medium leading-none tracking-[-0.04em]">
            <Lines lines={[<span key="a">What I <span className="serif-accent text-accent">{project.role.startsWith("Team") ? "helped build" : "built"}</span></span>]} />
          </h2>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {project.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.06} y={16} className="bg-bg">
                <div className="h-full p-7 transition-colors duration-500 hover:bg-surface">
                  <span className="label !text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 text-lg font-medium tracking-tight">{f.title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {project.gallery && (
          <section className="shell grid gap-5 pb-24 md:grid-cols-2 md:pb-36">
            {project.gallery.map((src, i) => (
              <Reveal key={src} delay={i * 0.1}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
                  <Image src={src} alt={`${project.title} screen ${i + 1}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </section>
        )}

        <section className="shell grid gap-12 pb-24 md:grid-cols-12 md:pb-36">
          <Reveal className="md:col-span-5">
            <p className="label mb-6 flex items-center gap-3">
              <span className="text-accent">+</span> Technology
            </p>
            <dl className="border-t border-line">
              {project.tech.map((t) => (
                <div key={t.label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-4">
                  <dt className="label pt-0.5">{t.label}</dt>
                  <dd className="text-[0.95rem]">{t.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <p className="label mb-6 flex items-center gap-3">
              <span className="text-accent">+</span> The result
            </p>
            <p className="serif-accent text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.2] text-ink">
              {project.result}
            </p>
          </Reveal>
        </section>

        <Link
          href={`/work/${next.slug}`}
          data-cursor="Next"
          className="group relative block overflow-hidden border-t border-line"
        >
          <Image
            src={next.cover}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-0 transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-25"
          />
          <div className="shell relative flex flex-col gap-4 py-20 md:py-32">
            <p className="label">Next project</p>
            <p className="flex items-center gap-6 text-[clamp(2.4rem,8vw,8rem)] font-semibold leading-none tracking-[-0.05em]">
              {next.title}
              <ArrowUpRight className="h-[0.6em] w-[0.6em] shrink-0 text-accent transition-transform duration-700 group-hover:rotate-45" />
            </p>
          </div>
        </Link>
      </main>
      <Contact />
    </>
  );
}

function splitTitle(title: string) {
  const words = title.split(" ");
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}
