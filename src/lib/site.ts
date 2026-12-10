export const site = {
  name: "Oriolowo Mustapha",
  shortName: "Apha",
  role: "Software Engineer",
  title: "Oriolowo Mustapha — Software Engineer",
  description:
    "Backend-focused Software Engineer building secure, scalable web applications and REST APIs with C#/.NET and TypeScript/Node.js. Specialised in Clean Architecture, CQRS, and AI integration.",
  email: "oriolowomustapha@gmail.com",
  location: "Nigeria",
  availability: "Mon — Fri",
  available: true,
  yearsExperience: 3,
  resumeUrl: "/Oriolowo_Mustapha_General_Software_Engineer_Resume.pdf",
  whatsapp: "https://wa.me/2347031602720",
  university:
    "Federal University of Agriculture, Abeokuta (FUNAAB)",
  degree: "Computer Science",
  links: {
    github: "https://github.com/Oriolowo-Mustapha",
    linkedin: "https://www.linkedin.com/in/oriolowo-mustapha-29b769394/",
    twitter: "https://x.com/Apha_Base",
  },
} as const;

/**
 * Primary navigation. These are real routes, not in-page anchors, so the
 * dock's active state comes from the pathname rather than scroll position.
 * `icon` is a key rather than a component so this stays serialisable and
 * usable from server components.
 */
export const nav = [
  { label: "Home", href: "/", icon: "home" },
  { label: "About", href: "/about", icon: "about" },
  { label: "Roles", href: "/roles", icon: "roles" },
  { label: "Say hello", href: "/say-hello", icon: "contact" },
] as const;

/** Rotating titles in the hero. Also shown all at once under reduced motion. */
export const roleTitles = [
  "Software Engineer",
  "Backend Developer",
  "Clean Architecture Practitioner",
  "AI Integration Engineer",
] as const;

export const bio = [
  {
    text: "My name is Oriolowo Mustapha. I am a Software Engineer from Nigeria, focused on building secure, scalable systems that stay reliable, maintainable, and useful under real-world constraints.",
    emphasis: ["Oriolowo Mustapha", "Software Engineer", "Nigeria"],
    signal: ["secure, scalable systems"],
  },
  {
    text: "I work across backend architecture, API design, data modeling, background-job workflows, and product-facing interfaces. My core stack includes C#, ASP.NET Core, TypeScript, Node.js, Express, React, PostgreSQL, MySQL, MongoDB, Redis, and queue-based systems like Hangfire and BullMQ. I lean on Clean Architecture, CQRS, and MediatR to keep codebases easy to reason about and easy to change.",
    emphasis: [
      "backend architecture",
      "API design",
      "data modeling",
      "background-job workflows",
      "product-facing interfaces",
      "C#",
      "ASP.NET Core",
      "TypeScript",
      "Node.js",
      "Express",
      "React",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "queue-based systems",
      "Hangfire",
      "BullMQ",
      "Clean Architecture",
      "CQRS",
      "MediatR",
    ],
    signal: ["easy to reason about", "easy to change"],
  },
  {
    text: "I have shipped systems across fintech, healthtech, agritech, edtech, and AI tooling, from cooperative savings and escrow payments to multi-LLM diagnostics, fact-checking, and skill-assessment platforms. I care about clear engineering decisions, dependable execution, and building software that can grow without becoming difficult to change.",
    emphasis: [
      "fintech",
      "healthtech",
      "agritech",
      "edtech",
      "AI tooling",
      "cooperative savings",
      "escrow payments",
      "multi-LLM diagnostics",
      "fact-checking",
      "skill-assessment platforms",
      "clear engineering decisions",
    ],
    signal: ["dependable execution"],
  },
] as const;

export const summary =
  "Backend-focused Software Engineer with strong full-stack experience, building secure, scalable web applications and REST APIs with TypeScript/Node.js and C# / ASP.NET Core. Specialised in clean architectures and AI/LLM integrations.";

export const experience = [
  {
    role: "Full-Stack & Back End Engineer",
    org: "T Twins Stitches",
    kind: "Client · Contract",
    location: "Lagos, Nigeria (Remote)",
    start: "Sep 2026",
    end: "Nov 2026",
    current: false,
    bullets: [
      "Architected and shipped the production e-commerce and bespoke tailoring platform (www.ttwinsstitches.com and api.ttwinsstitches.com) using .NET 10 Clean Architecture, CQRS with MediatR, PostgreSQL, and a React 19 + TypeScript storefront.",
      "Engineered HMAC-signed HttpOnly guest identity middleware with automatic cart and wishlist merging on login, atomic size-level stock reservation, and Paystack + bank-transfer checkout with HMAC-SHA512 webhook verification.",
      "Built serializable-transaction fitting appointment scheduling, VAPID Web Push and background MailKit notifications for admin order/booking alerts, and revenue analytics dashboards.",
    ],
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "C#",
      "PostgreSQL",
      "EF Core",
      "MediatR",
      "React 19",
      "TypeScript",
      "Paystack",
      "Cloudinary",
    ],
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
      "Designed and built the Resumeefy Jobs Backend, managing the full lifecycle from the initial C# implementation to the current Node.js architecture.",
      "Utilised Express and Prisma to optimise API performance and database management.",
      "Implemented BullMQ for reliable message queuing in a fast-paced startup environment.",
    ],
    stack: [
      "JavaScript",
      "Express.js",
      "C#",
      "ASP.NET Web API",
      "GitHub",
      "Git",
    ],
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
      "Designed, developed, and implemented RESTful API endpoints for core application services using C#/Node.js, specifically focusing on all CRUD operations.",
      "Seamlessly integrated API logic with the underlying PostgreSQL or MongoDB database by utilising the ORM and writing optimised queries.",
    ],
    stack: ["ASP.NET MVC", "ASP.NET Web API", "C#", "Express.js", "JavaScript"],
  },
] as const;

/**
 * Hackathon results, newest first. `projectSlug` links the result to a project
 * page in `projects.ts`; every entry here has a shipping project behind it.
 */
export const hackathons = [
  {
    event: "10Alytics Global Hackathon 2026",
    organiser: "10Alytics",
    location: "Global · Virtual",
    date: "Dec 2026",
    project: "MedLoop AI",
    projectSlug: "medloop-ai",
    result: "6th place · Top 11 Finalist",
    track: "Health Track · UN SDG 12",
    summary:
      "Placed 6th overall (70% finale score) as a Top 11 finalist out of 394 registered teams for Team HackForge — building a predictive pharmaceutical expiry and circular redistribution platform calibrated on 10,324 USAID SCMS shipments and 24 geolocated Nigerian health facilities.",
  },
  {
    event: "DevFest Abeokuta Buildathon",
    organiser: "DevFest Abeokuta 2026",
    location: "Abeokuta",
    date: "Nov 2026",
    project: "FarmHand",
    projectSlug: "farmhand",
    result: "3rd place",
    track: "Build. Secure. Scale.",
    summary:
      "Podium finish for Team HackForge: a responsible-AI livestock health platform with source-labelled urgency assessments, veterinary coordination, and server-verified consultation payments.",
  },
  {
    event: "Hacktoberfest Hack Day",
    organiser: "B54 · MLH season",
    location: "FUNAAB, Abeokuta",
    date: "Oct 2026",
    project: "PatchSignal",
    projectSlug: "patchsignal",
    result: "Winner",
    track: "Best Open-Source AI Project",
    summary:
      "One of three winners from fourteen one-day teams, for an AI-assisted bug-reproduction evidence system — AI explains, deterministic rules decide, humans file.",
  },
  {
    event: "G-SPARK Summit 1.0 Hackathon",
    organiser: "G-SPARK Summit",
    location: "FUNAAB, Abeokuta",
    date: "May 2026",
    project: "AgroGuardian AI",
    projectSlug: "agroguardian-ai",
    result: "2nd runner-up",
    track: "₦200,000 prize",
    summary:
      "Top-three finish at the Agritech/AI-ML summit hackathon for the climate-smart agriculture platform — climate-risk modelling, AI diagnostics, and carbon MRV.",
  },
] as const;

/** One hackathon result row, as rendered on /about. */
export type HackathonResult = (typeof hackathons)[number];

export const skills = [
  {
    label: "Languages",
    items: [
      "C#",
      "TypeScript",
      "JavaScript (ES6+)",
      "SQL",
      "Python",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Backend",
    items: [
      "ASP.NET Core Web API (.NET 8 / .NET 10)",
      "Node.js and Express.js (v5)",
      "Entity Framework Core (code-first migrations) and Mongoose",
      "MediatR, FluentValidation, AutoMapper",
      "Passport.js and Multer",
      "REST API design, documented with Swagger/OpenAPI, NSwag, and Scalar",
    ],
  },
  {
    label: "Architecture and patterns",
    items: [
      "Clean (Onion) Architecture, CQRS, Domain-Driven Design",
      "Repository and Unit of Work",
      "Transactional Outbox, idempotent transactions",
      "Multi-tenant design, role-based access control",
      "Webhook design",
      "Background job processing (Hangfire, BullMQ, MassTransit, hosted workers)",
      "LLM fallback routing, exponential backoff, circuit breakers",
    ],
  },
  {
    label: "Databases",
    items: [
      "PostgreSQL, MongoDB, Redis, SQL Server, MySQL",
      "Schema design, stored procedures, LINQ",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React 19, Vite, React Router v7",
      "TanStack Query, Zustand",
      "Tailwind CSS v4, Framer Motion, Radix UI, Lucide",
      "React Hook Form with Zod, Axios interceptors",
      "Responsive design and gamified, neumorphic UI",
    ],
  },
  {
    label: "Payments and fintech",
    items: [
      "Paystack, Nomba, ALATPay, Monnify",
      "HMAC webhook verification, virtual accounts, payouts, refunds, reversals",
      "Ledger accounting, reconciliation, escrow flows, BVN/KYC",
    ],
  },
  {
    label: "AI and LLM engineering",
    items: [
      "OpenAI (GPT-4o, GPT-4o-mini), Google Gemini, Groq, OpenRouter",
      "Multimodal and vision pipelines",
      "Structured outputs with Zod and JSON repair",
      "Prompt design and AI-generated assessments",
      "SerpAPI and the YouTube Data API",
    ],
  },
  {
    label: "Code execution",
    items: [
      "Judge0 sandbox, language-specific test harnesses for 6 languages",
    ],
  },
  {
    label: "Authentication and security",
    items: [
      "JWT with refresh-token rotation, Google OAuth 2.0, BCrypt, PBKDF2, HMAC signature verification, EXIF GPS/timestamp verification",
    ],
  },
  {
    label: "Cloud, DevOps and testing",
    items: [
      "Azure (App Service, Virtual Machines, Application Insights), Railway, Vercel",
      "Docker (multi-stage builds)",
      "Git and GitHub Actions (CI, CodeQL, Dependabot, branch protection)",
      "Serilog and Winston logging",
      "xUnit (unit, domain, integration), Postman",
    ],
  },
] as const;
