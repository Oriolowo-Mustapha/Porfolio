import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from "lucide-react";

import { Rule } from "@/components/primitives";
import { ProjectFrame } from "@/components/project-frame";
import { RichOverview } from "@/components/rich-overview";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getProject, projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-4">
      <h2 className="font-display text-3xl font-bold text-ink">{children}</h2>
      <Rule className="mb-1.5 flex-1" />
    </div>
  );
}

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
      title: `${project.title} | ${project.category}`,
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
    project.demoUrl && { label: "Live site", href: project.demoUrl, icon: "live" },
    project.frontendUrl && { label: "Frontend repo", href: project.frontendUrl, icon: "code" },
    project.backendUrl && { label: "Source code", href: project.backendUrl, icon: "code" },
  ].filter(Boolean) as { label: string; href: string; icon: "live" | "code" }[];

  return (
    <article className="border-b border-rule">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft
            className="size-4 transition-transform duration-200 ease-out-expo group-hover:-translate-x-0.5"
            aria-hidden
          />
          Back to selected work
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.kind ? (
              <span
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold",
                  project.kind === "Hackathon"
                    ? "border-signal/50 bg-signal-soft text-signal"
                    : "border-signal-deep/45 bg-paper-tint text-signal-deep",
                )}
              >
                {project.kind}
              </span>
            ) : null}
            <span className="text-sm font-medium text-ink-muted">
              {project.hackathonName ?? project.category}
            </span>
          </div>

          <h1 className="font-display mt-4 text-4xl font-bold text-ink sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl">
            {project.description}
          </p>
        </header>

        <div className="mt-10">
          <ProjectFrame
            project={project}
            priority
            aspectClass="aspect-[16/9] sm:aspect-[16/7.5]"
          />
        </div>

        {links.length ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "pressable inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors",
                  l.icon === "live"
                    ? "bg-signal text-paper hover:bg-signal-deep"
                    : "border border-rule-strong/60 bg-paper-raised text-ink hover:border-signal hover:text-signal",
                )}
              >
                {l.icon === "live" ? (
                  <ExternalLink className="size-4" aria-hidden />
                ) : (
                  <Code2 className="size-4" aria-hidden />
                )}
                {l.label}
              </a>
            ))}
          </div>
        ) : null}

        <Rule className="mt-14" />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            <ScrollReveal>
              <SubHeading>Overview</SubHeading>
              <div className="mt-6 max-w-[68ch]">
                <RichOverview project={project} />
              </div>
            </ScrollReveal>

            <div className="mt-14">
              <ScrollReveal>
                <SubHeading>Key architecture chapters</SubHeading>
              </ScrollReveal>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.modules.map((m, i) => (
                  <div
                    key={m.title}
                    className="rounded-2xl border border-rule bg-paper-raised p-5"
                  >
                    <dt className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold tabular-nums text-signal">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-lg font-semibold text-ink">
                        {m.title}
                      </span>
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {m.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <aside>
            <div className="rounded-3xl border border-rule bg-paper-raised p-6 lg:sticky lg:top-24">
              <h2 className="text-sm font-semibold text-ink">Full stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-rule bg-paper-sunken px-3 py-1.5 font-mono text-xs text-ink-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <Link
          href={`/projects/${next.slug}`}
          className="lift group mt-20 block border-t border-rule pt-8"
        >
          <span className="text-xs font-medium text-ink-faint">Next project</span>
          <span className="font-display mt-2 block text-3xl font-bold text-ink transition-colors duration-150 group-hover:text-signal sm:text-4xl">
            {next.title}
            <ArrowUpRight
              className="ml-2 inline size-6 align-middle transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </span>
        </Link>
      </div>
    </article>
  );
}
