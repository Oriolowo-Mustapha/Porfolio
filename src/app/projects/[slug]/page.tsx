import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Label, Rule } from "@/components/primitives";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getProject, projects } from "@/lib/projects";

/** A section heading inside the brief: display-serif title with a hairline. */
function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-4">
      <h2 className="font-display text-3xl">{children}</h2>
      <Rule className="mb-1.5 flex-1" />
    </div>
  );
}

/** Pre-renders every project at build time. */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — ${project.category}`,
      description: project.description,
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const links = [
    project.demoUrl && { label: "Live demo", href: project.demoUrl },
    project.frontendUrl && { label: "Frontend", href: project.frontendUrl },
    project.backendUrl && { label: "Backend", href: project.backendUrl },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <article className="border-b border-rule">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/projects"
          className="label reveal group inline-flex items-center gap-1.5 text-ink-muted hover:text-ink"
        >
          <ArrowLeft
            className="size-3 transition-transform duration-200 ease-out-expo group-hover:-translate-x-0.5"
            aria-hidden
          />
          All projects
        </Link>

        <header className="mt-8">
          <Label className="reveal reveal-delay-1 text-signal">{project.category}</Label>
          <h1 className="font-display mt-4 text-[clamp(2.5rem,7vw,4.5rem)]">
            <span className="line-mask">
              <span className="line-rise">
                {project.title}
                <span className="text-signal">.</span>
              </span>
            </span>
          </h1>
          <p className="reveal reveal-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            {project.description}
          </p>
        </header>

        {project.image ? (
          <div className="shutter-frame relative mt-12 aspect-16/7 w-full rounded-sm border border-rule bg-paper-raised">
            <Image
              src={project.image}
              alt={`${project.title} interface`}
              fill
              priority
              sizes="(min-width: 1200px) 1200px, 92vw"
              className="shutter-img object-cover object-top"
            />
          </div>
        ) : null}

        {links.length ? (
          <div className="reveal reveal-delay-3 mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable group inline-flex items-center gap-1.5 text-sm"
              >
                <span className="link-underline">{l.label}</span>
                <ArrowUpRight
                  className="size-3.5 text-ink-faint transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            ))}
            {project.backendOnly ? (
              <span className="label self-center rounded-sm border border-rule px-2 py-1">
                Backend only
              </span>
            ) : null}
          </div>
        ) : null}

        <Rule className="mt-14" />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div>
            <ScrollReveal>
              <SubHeading>The brief</SubHeading>
              <p className="mt-8 max-w-[68ch] text-lg leading-relaxed text-ink-muted">
                {project.longDescription}
              </p>
            </ScrollReveal>

            <div className="scroll-settle mt-16">
              <ScrollReveal>
                <SubHeading>Capabilities</SubHeading>
              </ScrollReveal>
              <dl className="mt-8 divide-y divide-rule border-y border-rule">
                {project.modules.map((m, i) => (
                  <ScrollReveal
                    key={m.title}
                    delay={Math.min(i * 45, 180)}
                    className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
                  >
                    <dt className="flex items-baseline gap-3">
                      <span className="label tabular-nums text-signal">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-xl">{m.title}</span>
                    </dt>
                    <dd className="text-ink-muted">{m.detail}</dd>
                  </ScrollReveal>
                ))}
              </dl>
            </div>
          </div>

          <aside>
            <div className="lg:sticky lg:top-24 rounded-sm border border-rule bg-paper-sunken/55 p-6">
              <h2 className="label">Stack</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-sm border border-rule bg-paper-raised px-2.5 py-1.5 font-mono text-xs text-ink-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <Rule className="my-8" />

              <h2 className="label">Filed under</h2>
              <p className="mt-3 text-sm text-ink-muted">{project.category}</p>
            </div>
          </aside>
        </div>

        <Link
          href={`/projects/${next.slug}`}
          className="lift group mt-20 block border-t border-rule pt-8"
        >
          <span className="label">Next project</span>
          <span className="font-display mt-3 block text-3xl transition-colors duration-150 group-hover:text-signal sm:text-4xl">
            {next.title}
            <ArrowUpRight
              className="ml-2 inline size-5 align-middle transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </span>
        </Link>
      </div>
    </article>
  );
}
