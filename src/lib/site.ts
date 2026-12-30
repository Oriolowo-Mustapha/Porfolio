export const site = {
  name: "Oriolowo Mustapha",
  shortName: "Apha",
  role: "Software Engineer",
  title: "Oriolowo Mustapha | Software Engineer",
  description:
    "Software engineer building reliable backend systems, REST APIs, and full-stack web products with C#/.NET and TypeScript/Node.js. Focused on clean architecture, payments, and applied AI.",
  email: "oriolowomustapha@gmail.com",
  location: "Nigeria",
  availability: "Mon to Fri",
  available: true,
  yearsExperience: 3,
  resumeUrl: "/Oriolowo_Mustapha_General_Software_Engineer_Resume.pdf",
  whatsapp: "https://wa.me/2347031602720",
  university: "Federal University of Agriculture, Abeokuta (FUNAAB)",
  degree: "Computer Science",
  links: {
    github: "https://github.com/Oriolowo-Mustapha",
    linkedin: "https://www.linkedin.com/in/oriolowo-mustapha-29b769394/",
    twitter: "https://x.com/aphabase",
    instagram: "https://www.instagram.com/aphabase?dmpr=cWhla3d6OHcwZ200",
  },
} as const;

export const nav = [
  { label: "Home", href: "/#top", icon: "home", section: "top" },
  { label: "Skills", href: "/#skills", icon: "skills", section: "skills" },
  { label: "Work", href: "/#work", icon: "work", section: "work" },
  { label: "Hackathons", href: "/#hackathons", icon: "hackathons", section: "hackathons" },
  { label: "Roles", href: "/#roles", icon: "roles", section: "roles" },
  { label: "About", href: "/#about", icon: "about", section: "about" },
  { label: "Contact", href: "/#contact", icon: "contact", section: "contact" },
] as const;

export const roleTitles = [
  "Software Engineer",
  "Backend Systems Engineer",
  "C# / .NET & TypeScript",
  "Applied AI Engineer",
] as const;

export const bio = [
  {
    text: "I'm Oriolowo Mustapha, a software engineer in Nigeria who builds backends and full-stack products meant to survive real traffic, strict money rules, and tight shipping windows.",
    emphasis: ["Oriolowo Mustapha", "software engineer", "Nigeria"],
    signal: ["survive real traffic"],
  },
  {
    text: "I'm a 3x hackathon winner with 20+ shipped projects across fintech, healthtech, agritech, edtech, and developer tools, alongside client contract work taking products from schema design straight to production.",
    emphasis: ["fintech", "healthtech", "agritech", "edtech", "developer tools", "client contract work"],
    signal: ["3x hackathon winner", "20+ shipped projects"],
  },
  {
    text: "My daily stack centers on C#, ASP.NET Core, TypeScript, Node.js, React, Next.js, and PostgreSQL. I lean on clean architecture, background queues with Hangfire and BullMQ, signed webhooks, and applied AI where deterministic code always makes the final call.",
    emphasis: [
      "C#",
      "ASP.NET Core",
      "TypeScript",
      "Node.js",
      "React",
      "Next.js",
      "PostgreSQL",
      "Hangfire",
      "BullMQ",
    ],
    signal: ["deterministic code always makes the final call"],
  },
] as const;

export const summary =
  "Backend-focused software engineer with full-stack delivery experience in C#/.NET and TypeScript/Node.js, specializing in clean architecture, payment systems, and grounded AI integration.";

export const experience = [
  {
    role: "Software Engineer",
    org: "Sysbeams / Code Learners Hub",
    kind: "Intern & Fellow",
    location: "Abeokuta, Nigeria",
    start: "Jul 2024",
    end: "Sep 2026",
    current: false,
    bullets: [
      "Built REST APIs in C#, ASP.NET Core, and PostgreSQL across internal and client platforms, including idempotent fee-disbursement payment modules.",
      "Designed relational schemas, stored procedures, and LINQ queries backed by multi-tier RBAC, cryptographic verification, and transactional consistency.",
    ],
    stack: ["C#", "ASP.NET Core", "PostgreSQL", "EF Core", "LINQ", "RBAC"],
  },
  {
    role: "Back End Developer",
    org: "Resumeefy",
    kind: "Contract",
    location: "Remote",
    start: "Dec 2025",
    end: "Feb 2026",
    current: false,
    bullets: [
      "Owned the Resumeefy Jobs API from its initial C# and ASP.NET Web API version through the transition to Node.js, Express, and Prisma.",
      "Added BullMQ background workers, Redis queuing, JWT refresh rotation, and Google OAuth for employer and job-seeker workflows.",
    ],
    stack: ["Node.js", "Express", "Prisma", "BullMQ", "Redis", "C#"],
  },
  {
    role: "Back End Developer",
    org: "HNG Tech",
    kind: "Internship",
    location: "Remote",
    start: "Oct 2025",
    end: "Dec 2025",
    current: false,
    bullets: [
      "Shipped RESTful CRUD services in C# (ASP.NET MVC / Web API) and Node.js (Express) across team sprint deliverables.",
      "Connected API handlers to PostgreSQL and MongoDB with ORM mapping and optimized read/write queries.",
    ],
    stack: ["ASP.NET Web API", "C#", "Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
] as const;

export const hackathons = [
  {
    event: "10Alytics Global Hackathon 2026",
    organiser: "10Alytics",
    location: "Global, Virtual",
    date: "Dec 2026",
    project: "MedLoop AI",
    projectSlug: "medloop-ai",
    result: "6th of 394",
    track: "Top 11 Finalist · Health Track (SDG 12)",
    summary:
      "Finished 6th overall with a 70% finale score for Team HackForge. Built a predictive pharmaceutical expiry and circular redistribution system calibrated on 10,324 USAID SCMS shipments and 24 Nigerian health facilities.",
  },
  {
    event: "DevFest Abeokuta Buildathon",
    organiser: "DevFest Abeokuta 2026",
    location: "Abeokuta",
    date: "Nov 2026",
    project: "FarmHand",
    projectSlug: "farmhand",
    result: "3rd Place",
    track: "Build. Secure. Scale.",
    summary:
      "Podium finish for Team HackForge with a livestock and poultry health platform combining multilingual voice/photo intake, vet coordination, and server-verified Flutterwave payments.",
  },
  {
    event: "Hacktoberfest Hack Day",
    organiser: "B54 · MLH Season",
    location: "FUNAAB, Abeokuta",
    date: "Oct 2026",
    project: "PatchSignal",
    projectSlug: "patchsignal",
    result: "Winner",
    track: "Best Open-Source AI Project",
    summary:
      "One of three winning builds out of 14 one-day teams. Turns vague bug reports into executed Vitest runs inside isolated Docker sandboxes with deterministic verdict classification.",
  },
  {
    event: "G-SPARK Summit 1.0 Hackathon",
    organiser: "G-SPARK Summit",
    location: "FUNAAB, Abeokuta",
    date: "May 2026",
    project: "AgroGuardian AI",
    projectSlug: "agroguardian-ai",
    result: "2nd Runner-up",
    track: "₦200,000 Prize + ₦100,000 Scholarship",
    summary:
      "Top-three finish at the agritech and AI summit for a climate-smart farming backend with EXIF-verified carbon MRV, soil-aware climate risk modeling, and vision diagnostics.",
  },
] as const;

export type HackathonResult = (typeof hackathons)[number];

export const skills = [
  {
    label: "Languages",
    items: ["C#", "TypeScript", "JavaScript (ES6+)", "SQL", "Python", "HTML5", "CSS3"],
  },
  {
    label: "Backend",
    items: [
      ".NET 10 / 8, ASP.NET Core (Web API, Minimal APIs)",
      "Entity Framework Core, MediatR, FluentValidation, AutoMapper",
      "Node.js, Express 5, Prisma, Mongoose, Zod",
      "REST APIs, WebSockets, SSE, OpenAPI, Swagger, Scalar",
    ],
  },
  {
    label: "Architecture & Security",
    items: [
      "Clean Architecture, CQRS, Domain-Driven Design",
      "Transactional Outbox, Idempotency, Multi-tier RBAC",
      "JWT refresh rotation & theft detection, Google OAuth 2.0",
      "Web Crypto AES-256-GCM, Argon2id, BCrypt, HMAC webhooks",
    ],
  },
  {
    label: "Data & Messaging",
    items: [
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Redis",
      "Supabase (RLS)",
      "Hangfire",
      "BullMQ",
      "MassTransit",
      "S3-compatible storage",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React 19",
      "Next.js 16",
      "Vite",
      "Tailwind CSS v4",
      "TanStack Query",
      "Zustand",
      "SWR",
      "Recharts",
      "React Hook Form",
      "shadcn/ui",
      "Radix UI",
      "Framer Motion",
    ],
  },
  {
    label: "AI & Integrations",
    items: [
      "Paystack",
      "Flutterwave",
      "Nomba API",
      "Gemini",
      "OpenAI",
      "OpenRouter",
      "Groq",
      "Deepgram",
      "Telegram Bot API",
    ],
  },
  {
    label: "Cloud & Testing",
    items: [
      "Azure",
      "Vultr",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "Railway",
      "Render",
      "Heroku",
      "xUnit",
      "Vitest",
      "Playwright",
      "axe-core (WCAG 2.2 AA)",
      "k6",
    ],
  },
] as const;
