"use client";

import { useState } from "react";

import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

type SkillItem = {
  id: string;
  name: string;
  role: string;
  logo: string;
  mono?: boolean;
};

const SKILLS: readonly SkillItem[] = [
  { id: "csharp", name: "C#", role: "Primary language", logo: "/skills/csharp.svg" },
  { id: "dotnet", name: ".NET 10", role: "ASP.NET Core & CQRS", logo: "/skills/dotnet.svg" },
  { id: "typescript", name: "TypeScript", role: "Full-stack safety", logo: "/skills/typescript.svg" },
  { id: "nextjs", name: "Next.js 16", role: "App Router & RSC", logo: "/skills/nextjs.svg", mono: true },
  { id: "react", name: "React 19", role: "Interactive UI", logo: "/skills/react.svg" },
  { id: "postgresql", name: "PostgreSQL", role: "Relational & ACID", logo: "/skills/postgresql.svg" },
  { id: "nodejs", name: "Node.js", role: "APIs & workers", logo: "/skills/nodejs.svg" },
  { id: "express", name: "Express 5", role: "REST services", logo: "/skills/express.svg", mono: true },
  { id: "tailwindcss", name: "Tailwind CSS", role: "v4 design systems", logo: "/skills/tailwindcss.svg" },
  { id: "javascript", name: "JavaScript", role: "ES6+ runtime", logo: "/skills/javascript.svg" },
  { id: "python", name: "Python", role: "ML & ETL pipelines", logo: "/skills/python.svg" },
  { id: "mongodb", name: "MongoDB", role: "Document store", logo: "/skills/mongodb.svg" },
  { id: "redis", name: "Redis", role: "Cache & BullMQ", logo: "/skills/redis.svg" },
  { id: "prisma", name: "Prisma", role: "Type-safe ORM", logo: "/skills/prisma.svg", mono: true },
  { id: "supabase", name: "Supabase", role: "Managed Postgres & RLS", logo: "/skills/supabase.svg" },
  { id: "docker", name: "Docker", role: "Containers & sandboxes", logo: "/skills/docker.svg" },
  { id: "azure", name: "Azure", role: "App Service & VMs", logo: "/skills/azure.svg" },
  { id: "gemini", name: "Gemini", role: "Multimodal & Gemma 4", logo: "/skills/gemini.svg" },
  { id: "openai", name: "OpenAI", role: "GPT-4o pipelines", logo: "/skills/openai.svg", mono: true },
  { id: "playwright", name: "Playwright", role: "E2E & WCAG scans", logo: "/skills/playwright.svg" },
  { id: "vercel", name: "Vercel", role: "Frontend hosting", logo: "/skills/vercel.svg", mono: true },
  { id: "github", name: "GitHub", role: "Actions & CI/CD", logo: "/skills/github.svg", mono: true },
  { id: "git", name: "Git", role: "Version control", logo: "/skills/git.svg" },
  { id: "mysql", name: "MySQL", role: "Relational SQL", logo: "/skills/mysql.svg" },
  { id: "vite", name: "Vite", role: "Fast bundling", logo: "/skills/vite.svg" },
  { id: "vitest", name: "Vitest", role: "Unit & runner tests", logo: "/skills/vitest.svg" },
  { id: "swagger", name: "Swagger", role: "OpenAPI docs", logo: "/skills/swagger.svg" },
  { id: "railway", name: "Railway", role: "API hosting", logo: "/skills/railway.svg", mono: true },
  { id: "cloudinary", name: "Cloudinary", role: "Media pipelines", logo: "/skills/cloudinary.svg" },
  { id: "postman", name: "Postman", role: "API verification", logo: "/skills/postman.svg" },
  { id: "sqlserver", name: "SQL Server", role: "Enterprise SQL", logo: "/skills/sqlserver.svg" },
  { id: "zod", name: "Zod", role: "Schema validation", logo: "/skills/zod.svg" },
  { id: "vultr", name: "Vultr", role: "Managed cloud", logo: "/skills/vultr.svg" },
  { id: "render", name: "Render", role: "API hosting", logo: "/skills/render.svg", mono: true },
  { id: "heroku", name: "Heroku", role: "Cloud deployment", logo: "/skills/heroku.svg" },
  { id: "telegram", name: "Telegram API", role: "Bot alerts & relays", logo: "/skills/telegram.svg" },
  { id: "radixui", name: "Radix UI", role: "Accessible primitives", logo: "/skills/radixui.svg", mono: true },
  { id: "k6", name: "k6", role: "Load testing", logo: "/skills/k6.svg" },
];

function SkillTile({
  skill,
  selected,
  onToggle,
}: {
  skill: SkillItem;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={cn(
        "pressable group flex min-w-[220px] shrink-0 cursor-pointer items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left transition-[transform,border-color,background-color,box-shadow] duration-200 sm:min-w-[252px] sm:px-6 sm:py-5",
        selected
          ? "-translate-y-1 border-signal bg-signal-soft/90 shadow-[0_12px_28px_rgba(255,90,31,0.24)]"
          : "border-rule-strong/55 bg-paper-raised shadow-[0_6px_18px_rgba(0,0,0,0.2)] hover:-translate-y-1 hover:border-signal/80",
      )}
    >
      <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-paper-sunken/85 p-2.5 transition-transform duration-300 ease-out-expo group-hover:scale-110">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={skill.logo}
          alt={skill.name}
          width={40}
          height={40}
          className={cn("size-10 object-contain", skill.mono && "mono-logo")}
        />
      </div>
      <div className="min-w-0">
        <p className="font-display truncate text-xl font-bold text-ink">
          {skill.name}
        </p>
        <p className="mt-0.5 truncate text-sm text-ink-muted">{skill.role}</p>
      </div>
    </button>
  );
}

export function SkillsShowcase() {
  const [selected, setSelected] = useState<{
    row: "a" | "b";
    id: string;
  } | null>(null);

  const mid = Math.ceil(SKILLS.length / 2);
  const rowA = SKILLS.slice(0, mid);
  const rowB = SKILLS.slice(mid);

  const handleToggle = (row: "a" | "b", id: string) => {
    setSelected((prev) =>
      prev && prev.row === row && prev.id === id ? null : { row, id },
    );
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-b border-rule bg-paper-sunken/70"
    >
      <div
        aria-hidden
        className="halftone-ember-subtle pointer-events-none absolute inset-0 opacity-25"
      />

      <div className="relative py-20 sm:py-24">
        <ScrollReveal className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="font-mono text-xs font-medium text-signal">
            Core toolkit
          </p>
          <h2
            id="skills-heading"
            className="font-display mt-2 text-4xl font-bold text-ink sm:text-5xl"
          >
            Skills
          </h2>
          <p className="mt-3 max-w-xl text-base text-ink-muted sm:text-lg">
            Languages, frameworks, databases, and cloud tools I build and ship
            with. Click any skill to pause its row; click again to resume.
          </p>
        </ScrollReveal>

        {/* Full-bleed dual-row opposite-direction kinetic logo tracks */}
        <div className="mt-10 space-y-2">
          <div className="marquee-viewport overflow-hidden py-2">
            <div
              className={cn(
                "marquee-track-left flex w-max gap-4 px-2",
                selected?.row === "a" && "marquee-paused",
              )}
            >
              {[...rowA, ...rowA].map((skill, i) => (
                <SkillTile
                  key={`a-${skill.id}-${i}`}
                  skill={skill}
                  selected={selected?.row === "a" && selected.id === skill.id}
                  onToggle={() => handleToggle("a", skill.id)}
                />
              ))}
            </div>
          </div>

          <div className="marquee-viewport overflow-hidden py-2">
            <div
              className={cn(
                "marquee-track-right flex w-max gap-4 px-2",
                selected?.row === "b" && "marquee-paused",
              )}
            >
              {[...rowB, ...rowB].map((skill, i) => (
                <SkillTile
                  key={`b-${skill.id}-${i}`}
                  skill={skill}
                  selected={selected?.row === "b" && selected.id === skill.id}
                  onToggle={() => handleToggle("b", skill.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
