"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

type SkillItem = {
  id: string;
  name: string;
  role: string;
  logo: string;
  mono?: boolean;
  shipped: string;
};

const SKILLS: readonly SkillItem[] = [
  {
    id: "csharp",
    name: "C#",
    role: "Primary language",
    logo: "/skills/csharp.svg",
    shipped:
      "Clean Architecture APIs, domain modeling, and transactional services across MedLoop AI, Levvy, T Twins Stitches, FarmHand, AjoCore, and InstaSafe.",
  },
  {
    id: "dotnet",
    name: ".NET 10",
    role: "ASP.NET Core & CQRS",
    logo: "/skills/dotnet.svg",
    shipped:
      "Minimal APIs, MediatR CQRS, FluentValidation, Hangfire jobs, and WebSockets powering 7+ production and hackathon backends.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    role: "Full-stack safety",
    logo: "/skills/typescript.svg",
    shipped:
      "End-to-end typed Next.js apps, Express 5 APIs, Zod schemas, and background workers for Dear Applicant, PatchSignal, VeriLens, and AgroGuardian AI.",
  },
  {
    id: "nextjs",
    name: "Next.js 16",
    role: "App Router & RSC",
    logo: "/skills/nextjs.svg",
    mono: true,
    shipped:
      "Fast standalone web frontends, same-origin BFF authentication, and interactive dashboards for Dear Applicant, Levvy, MedLoop AI, FarmHand, and PatchSignal.",
  },
  {
    id: "react",
    name: "React 19",
    role: "Interactive UI",
    logo: "/skills/react.svg",
    shipped:
      "Storefronts, real-time caption interfaces, state management with Zustand and TanStack Query, and responsive motion choreography.",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    role: "Relational & ACID",
    logo: "/skills/postgresql.svg",
    shipped:
      "Strict transactional schemas, serializable fitting booking, lease-based job queues, EF Core migrations, and Prisma modeling.",
  },
  {
    id: "nodejs",
    name: "Node.js",
    role: "APIs & workers",
    logo: "/skills/nodejs.svg",
    shipped:
      "Async REST backends and event-driven workers powering Resumeefy Jobs, AgroGuardian AI, VeriLens, and FEVM Lost & Found.",
  },
  {
    id: "express",
    name: "Express 5",
    role: "REST services",
    logo: "/skills/express.svg",
    mono: true,
    shipped:
      "Modular Express services with JWT refresh rotation, RBAC middleware, Zod validation, and structured Winston logging.",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    role: "v4 design systems",
    logo: "/skills/tailwindcss.svg",
    shipped:
      "Token-driven editorial interfaces, responsive layouts across 360px to 1920px, and dark/light theming across all recent web products.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    role: "ES6+ runtime",
    logo: "/skills/javascript.svg",
    shipped:
      "Browser media APIs, Web Push service workers, QR scanning interfaces, and lightweight client interactions.",
  },
  {
    id: "python",
    name: "Python",
    role: "ML & ETL pipelines",
    logo: "/skills/python.svg",
    shipped:
      "Trained MedLoop AI's 93.8%-accurate pharmaceutical expiry classifier on 10,324 USAID SCMS shipments and 24 facility trajectories.",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    role: "Document store",
    logo: "/skills/mongodb.svg",
    shipped:
      "Flexible persistence for multimodal fact-checking histories, agritech diagnostic logs, and job marketplace records.",
  },
  {
    id: "redis",
    name: "Redis",
    role: "Cache & BullMQ",
    logo: "/skills/redis.svg",
    shipped:
      "Queue-backed email dispatch, carbon MRV accrual jobs, and reliable background maintenance via BullMQ.",
  },
  {
    id: "prisma",
    name: "Prisma",
    role: "Type-safe ORM",
    logo: "/skills/prisma.svg",
    mono: true,
    shipped:
      "Powers PatchSignal's PostgreSQL evidence pipeline and Resumeefy's job marketplace data layer.",
  },
  {
    id: "supabase",
    name: "Supabase",
    role: "Managed Postgres & RLS",
    logo: "/skills/supabase.svg",
    shipped:
      "Row Level Security shareable recaps for Dear Applicant and PgBouncer transaction-pooled Postgres backend for MedLoop AI.",
  },
  {
    id: "docker",
    name: "Docker",
    role: "Containers & sandboxes",
    logo: "/skills/docker.svg",
    shipped:
      "Multi-stage API deployments and PatchSignal's network-isolated, non-root Vitest execution containers.",
  },
  {
    id: "azure",
    name: "Azure",
    role: "App Service & VMs",
    logo: "/skills/azure.svg",
    shipped:
      "Hosts InstaSafe's escrow API, self-hosted OpenWA WhatsApp gateway VM, and Application Insights telemetry.",
  },
  {
    id: "gemini",
    name: "Gemini",
    role: "Multimodal & Gemma 4",
    logo: "/skills/gemini.svg",
    shipped:
      "Powers evidence extraction in PatchSignal, multilingual intake in FarmHand, image alignment in VeriLens, and MedLoop AI's copilot.",
  },
  {
    id: "openai",
    name: "OpenAI",
    role: "GPT-4o pipelines",
    logo: "/skills/openai.svg",
    mono: true,
    shipped:
      "Structured JSON verification pipelines with automatic fallback routing in VeriLens, AgroGuardian AI, and MedLoop AI.",
  },
  {
    id: "playwright",
    name: "Playwright",
    role: "E2E & WCAG scans",
    logo: "/skills/playwright.svg",
    shipped:
      "Automated browser flows and axe WCAG 2.2 AA accessibility suites verifying Dear Applicant (Chrome & WebKit), Levvy (13 suites), and FarmHand (18 flows).",
  },
  {
    id: "vercel",
    name: "Vercel",
    role: "Frontend hosting",
    logo: "/skills/vercel.svg",
    mono: true,
    shipped:
      "Continuous production hosting for Dear Applicant, T Twins Stitches, MedLoop AI, FarmHand, AjoCore, AgroGuardian AI, and this portfolio.",
  },
  {
    id: "github",
    name: "GitHub",
    role: "Actions & CI/CD",
    logo: "/skills/github.svg",
    mono: true,
    shipped:
      "Automated build pipelines, PR workflows, CodeQL scans, and repository architecture across all projects.",
  },
  {
    id: "git",
    name: "Git",
    role: "Version control",
    logo: "/skills/git.svg",
    shipped:
      "Branch workflows, clean commit history, rebase hygiene, and team collaboration across solo and hackathon repos.",
  },
  {
    id: "mysql",
    name: "MySQL",
    role: "Relational SQL",
    logo: "/skills/mysql.svg",
    shipped:
      "Relational schema design, indexing, stored procedures, and transactional data modeling.",
  },
  {
    id: "vite",
    name: "Vite",
    role: "Fast bundling",
    logo: "/skills/vite.svg",
    shipped:
      "Powers the fast React 19 + TypeScript storefronts for T Twins Stitches and AgroGuardian AI.",
  },
  {
    id: "vitest",
    name: "Vitest",
    role: "Unit & runner tests",
    logo: "/skills/vitest.svg",
    shipped:
      "Executes isolated candidate reproduction tests inside PatchSignal's Docker sandbox runner.",
  },
  {
    id: "swagger",
    name: "Swagger",
    role: "OpenAPI docs",
    logo: "/skills/swagger.svg",
    shipped:
      "Interactive API contracts across MedLoop AI, InstaSafe, AjoCore, Skill-Matrix 2.0, and Resumeefy.",
  },
  {
    id: "railway",
    name: "Railway",
    role: "API hosting",
    logo: "/skills/railway.svg",
    mono: true,
    shipped:
      "Containerized production hosting for T Twins Stitches API, AjoCore, and background workers.",
  },
  {
    id: "cloudinary",
    name: "Cloudinary",
    role: "Media pipelines",
    logo: "/skills/cloudinary.svg",
    shipped:
      "Secure image uploads and optimization for T Twins Stitches, PatchSignal, VeriLens, and AgroGuardian AI.",
  },
  {
    id: "postman",
    name: "Postman",
    role: "API verification",
    logo: "/skills/postman.svg",
    shipped:
      "Endpoint collections, webhook replay testing, and auth-flow verification before production deploys.",
  },
  {
    id: "sqlserver",
    name: "SQL Server",
    role: "Enterprise SQL",
    logo: "/skills/sqlserver.svg",
    shipped:
      "Relational schema design, indexing, stored procedures, and EF Core migrations across enterprise .NET backends.",
  },
  {
    id: "zod",
    name: "Zod",
    role: "Schema validation",
    logo: "/skills/zod.svg",
    shipped:
      "Runtime request, form, and environment-variable validation across TypeScript, Next.js, and Express 5 services.",
  },
  {
    id: "vultr",
    name: "Vultr",
    role: "Managed cloud",
    logo: "/skills/vultr.svg",
    shipped:
      "Managed PostgreSQL and S3-compatible object storage powering Levvy's live-caption and audio-receipt pipeline.",
  },
  {
    id: "render",
    name: "Render",
    role: "API hosting",
    logo: "/skills/render.svg",
    mono: true,
    shipped:
      "Containerized backend deployments for PatchSignal and MedLoop AI with automated builds and health checks.",
  },
  {
    id: "heroku",
    name: "Heroku",
    role: "Cloud deployment",
    logo: "/skills/heroku.svg",
    shipped:
      "Production API hosting and dyno configuration for rapid competition and hackathon backends.",
  },
  {
    id: "telegram",
    name: "Telegram API",
    role: "Bot alerts & relays",
    logo: "/skills/telegram.svg",
    shipped:
      "Powers MedLoop AI's rural PHC nurse verification, low-stock reporting, and transfer-delivery relay bot.",
  },
  {
    id: "radixui",
    name: "Radix UI",
    role: "Accessible primitives",
    logo: "/skills/radixui.svg",
    mono: true,
    shipped:
      "Keyboard-navigable dialogs, menus, and accessible UI primitives powering shadcn/ui interfaces.",
  },
  {
    id: "k6",
    name: "k6",
    role: "Load testing",
    logo: "/skills/k6.svg",
    shipped:
      "Performance and concurrency stress checks validating FarmHand's booking and payment endpoints under load.",
  },
];

function SkillTile({
  skill,
  selected,
  onSelect,
}: {
  skill: SkillItem;
  selected: boolean;
  onSelect: (skill: SkillItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      aria-pressed={selected}
      className={cn(
        "pressable group flex min-w-[220px] shrink-0 items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 sm:min-w-[252px] sm:px-6 sm:py-5",
        selected
          ? "border-signal bg-signal-soft/80"
          : "border-rule bg-paper-raised/90 hover:border-signal/60",
      )}
    >
      <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-paper-sunken/80 p-2.5 transition-transform duration-300 ease-out-expo group-hover:scale-110">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={skill.logo}
          alt={skill.name}
          width={40}
          height={40}
          className={cn(
            "size-10 object-contain",
            skill.mono && "mono-logo",
          )}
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
  const [selected, setSelected] = useState<SkillItem>(SKILLS[1]); // .NET 10 default

  const mid = Math.ceil(SKILLS.length / 2);
  const rowA = SKILLS.slice(0, mid);
  const rowB = SKILLS.slice(mid);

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
            Tap any logo to see where I have shipped it in production or
            competitions.
          </p>
        </ScrollReveal>

        {/* Full-bleed dual-row opposite-direction kinetic logo tracks */}
        <div className="mt-12 space-y-4">
          <div className="marquee-viewport overflow-hidden">
            <div className="marquee-track-left flex w-max gap-4 px-2">
              {[...rowA, ...rowA].map((skill, i) => (
                <SkillTile
                  key={`a-${skill.id}-${i}`}
                  skill={skill}
                  selected={selected.id === skill.id}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>

          <div className="marquee-viewport overflow-hidden">
            <div className="marquee-track-right flex w-max gap-4 px-2">
              {[...rowB, ...rowB].map((skill, i) => (
                <SkillTile
                  key={`b-${skill.id}-${i}`}
                  skill={skill}
                  selected={selected.id === skill.id}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Interactive detail spotlight bar */}
        <ScrollReveal delay={80} className="mx-auto mt-10 max-w-[1200px] px-5 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-rule bg-paper-raised/90 p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7"
              >
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-signal/35 bg-paper-sunken p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selected.logo}
                    alt=""
                    width={44}
                    height={44}
                    className={cn(
                      "size-11 object-contain",
                      selected.mono && "mono-logo",
                    )}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      Shipped with {selected.name}
                    </h3>
                    <span className="font-mono text-xs text-signal-deep">
                      {selected.role}
                    </span>
                  </div>
                  <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-muted">
                    {selected.shipped}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
