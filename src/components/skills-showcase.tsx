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

function SkillTile({ skill }: { skill: SkillItem }) {
  return (
    <div className="group flex min-w-[220px] shrink-0 items-center gap-4 rounded-2xl border border-rule bg-paper-raised/90 px-5 py-4 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-signal/60 sm:min-w-[252px] sm:px-6 sm:py-5">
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
    </div>
  );
}

export function SkillsShowcase() {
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
            Languages, frameworks, databases, and cloud tools I build and ship
            with.
          </p>
        </ScrollReveal>

        {/* Full-bleed dual-row opposite-direction kinetic logo tracks */}
        <div className="mt-12 space-y-4">
          <div className="marquee-viewport overflow-hidden">
            <div className="marquee-track-left flex w-max gap-4 px-2">
              {[...rowA, ...rowA].map((skill, i) => (
                <SkillTile key={`a-${skill.id}-${i}`} skill={skill} />
              ))}
            </div>
          </div>

          <div className="marquee-viewport overflow-hidden">
            <div className="marquee-track-right flex w-max gap-4 px-2">
              {[...rowB, ...rowB].map((skill, i) => (
                <SkillTile key={`b-${skill.id}-${i}`} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
