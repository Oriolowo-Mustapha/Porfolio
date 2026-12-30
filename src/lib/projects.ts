export type ProjectModule = {
  title: string;
  detail: string;
};

export type ProjectKind = "Hackathon" | "Contract" | "Product";

export type Project = {
  slug: string;
  title: string;
  category: string;
  kind?: ProjectKind;
  hackathonName?: string;
  coreStack?: readonly string[];
  image: string | null;
  /** Set when the project has no public URL — rendered as a plain label. */
  backendOnly?: boolean;
  description: string;
  longDescription: string;
  stack: readonly string[];
  demoUrl?: string;
  backendUrl?: string;
  frontendUrl?: string;
  modules: readonly ProjectModule[];
};

export const projects = [
  {
    slug: "medloop-ai",
    title: "MedLoop AI",
    category: "HealthTech",
    kind: "Hackathon",
    hackathonName: "10Alytics Global Hackathon 2026",
    coreStack: [".NET 10", "PostgreSQL", "Next.js 16", "ML"],
    image: "/medloop.png",
    description:
      "Predicts hospital medicine expiry risk with 93.8% accuracy and routes surplus stock to nearby clinics before it goes to waste.",
    longDescription:
      "Built by Team HackForge for the 10Alytics Global Hackathon 2026 (UN SDG 12, Health Track), finishing as a Top 11 finalist and 6th overall (70% finale score) out of 394 registered teams. MedLoop AI addresses Sub-Saharan Africa's simultaneous surplus and scarcity medicine crisis, where urban tertiary hospitals discard 10% to 35% of procured drugs while nearby Primary Health Centers face stockouts. Calibrated on 10,324 real USAID SCMS shipments ($1.628B commodity spend, Nigeria #1 globally with 1,194 shipments / $350.27M and 11.5% late arrivals) and 24 geolocated Nigerian Tertiary, Secondary, and PHC facilities across Lagos, Abuja FCT, Kano, Rivers, and Oyo, its expiry-risk classifier achieves 93.8% accuracy, 93.9% precision, 93.0% recall, 93.4% F1, and 0.984 ROC-AUC. The platform pairs a .NET 10 Clean Architecture backend (ASP.NET Core Minimal APIs, segregated CQRS with MediatR, FluentValidation, EF Core 10 with Supabase PostgreSQL / PgBouncer port 6543 pooler, pure JWT RBAC without ASP.NET Identity, 3-day persistent sessions, SHA-256 hash-chained audit logs, Telegram & WhatsApp PHC relays, and a data-grounded Gemini/OpenAI Supply Copilot) with a Next.js 16, React 19, TypeScript, and Recharts command center frontend.",
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "C#",
      "Entity Framework Core 10",
      "PostgreSQL",
      "Supabase",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "JWT RBAC",
      "BCrypt",
      "Python",
      "Machine Learning",
      "Gemini API",
      "OpenAI",
      "Telegram Bot API",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Recharts",
      "SWR",
      "Tailwind CSS v4",
      "Docker",
      "xUnit",
      "Render",
      "Vercel",
    ],
    demoUrl: "https://medloop-ai-web.vercel.app",
    backendUrl: "https://github.com/Oriolowo-Mustapha/MedLoop-AI",
    modules: [
      {
        title: "Expiry-Risk ML Pipeline",
        detail:
          "Trained on 1,200 USAID-calibrated trajectories (80/20 holdout) to score pharmaceutical batch expiry risk at 93.8% accuracy and 0.984 ROC-AUC, projecting waste, financial loss, CO2e impact, and NAFDAC eligibility.",
      },
      {
        title: "Geospatial FEFO Redistribution Optimizer",
        detail:
          "Matches at-risk hospital inventory to nearby clinics using Haversine distance calculations while enforcing cold-chain compatibility and strict NAFDAC >=45-day remaining shelf-life gates.",
      },
      {
        title: "Pure JWT RBAC & 3-Day Persistent Sessions",
        detail:
          "Implements BCrypt password hashing, HMAC-SHA256 JWTs, single-use refresh-token rotation with replay detection, and PostgreSQL-persisted 72-hour sessions across CommandOfficer, HospitalPharmacist, PhcNurse, and Regulator roles.",
      },
      {
        title: "Immutable SHA-256 Audit Chain",
        detail:
          "Records batch registrations, redistribution dispatches, and 401/403 RBAC access denials in a cryptographically hash-chained audit log for end-to-end regulatory chain-of-custody.",
      },
      {
        title: "Rural PHC Telegram & WhatsApp Relays",
        detail:
          "Enables Primary Health Center nurses to verify identity via 6-digit codes, report low stock, check batch risk, and confirm circular transfer deliveries through 12 Telegram slash commands and WhatsApp bot workflows.",
      },
      {
        title: "Data-Grounded AI Supply Copilot & Command Center",
        detail:
          "Combines a Gemini/OpenAI Supply Copilot grounded in live facility and batch telemetry with a role-scoped Next.js 16 + Recharts dashboard, bulk CSV/XLSX import, and SDG 12 impact ledger.",
      },
    ],
  },
  {
    slug: "levvy",
    title: "Levvy",
    category: "Accessibility",
    kind: "Hackathon",
    hackathonName: "HackGlobal 2026",
    coreStack: [".NET 10", "WebSockets", "Deepgram", "Next.js 16"],
    image: "/levvy.png",
    description:
      "Live lecture accessibility with sub-3-second captions, multilingual subtitles, and cited Q&A backed by playable audio receipts.",
    longDescription:
      "Levvy is the accessibility layer for live lectures, built for HackGlobal 2026 (Polaris School of Technology). Hosts stream microphone or browser-tab audio in one click, and students join via a six-character room code to read synchronized original and translated captions, listen to Deepgram Aura-2 text-to-speech, and ask mid-lecture questions without raising a hand. Its core product rule is 'cite or say not covered': every AI answer, summary point, and flashcard is verified by a deterministic GroundingVerifier against real transcript millisecond offsets (±1000ms tolerance) and linked to a playable audio receipt via HTTP 206 Partial Content range streaming. The monorepo pairs a .NET 10 Clean Architecture backend (ASP.NET Core Minimal APIs, WebSockets, MediatR CQRS, FluentValidation, Entity Framework Core with Vultr Managed PostgreSQL, Hangfire, and Vultr S3-compatible Object Storage) with a Next.js 16 and React 19 standalone frontend, backed by 55 passing xUnit tests and 13 Playwright e2e + axe WCAG 2.2 AA scans.",
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "C#",
      "WebSockets",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Entity Framework Core",
      "PostgreSQL",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "Deepgram Nova-3",
      "Deepgram Aura-2",
      "Groq",
      "Hangfire",
      "Vultr Cloud",
      "S3 Object Storage",
      "xUnit",
      "Playwright",
      "Tailwind CSS",
    ],
    demoUrl: "https://levvy.tech",
    backendUrl: "https://github.com/Oriolowo-Mustapha/Levvy",
    modules: [
      {
        title: "Hot Audio Pipe & Resilient ASR",
        detail:
          "Streams 5-second WebM audio chunks over WebSockets directly into a ResilientAsrStreamer (Deepgram Nova-3 primary with diarization, Groq Whisper-large-v3-turbo circuit-breaker failover), bypassing MediatR overhead on the hot path to keep live caption latency under three seconds.",
      },
      {
        title: "Deterministic Grounding (\"Cite or Say Not Covered\")",
        detail:
          "Enforces strict source attribution through a GroundingVerifier that validates every LLM citation against recorded TranscriptSegment.OffsetMs values (±1000ms tolerance) before returning an answer or explicitly reporting not_covered.",
      },
      {
        title: "Playable Audio Receipts & S3 Range Streaming",
        detail:
          "Stores raw lecture recordings in Vultr S3-compatible Object Storage using streamed AWS SigV4 UNSIGNED-PAYLOAD uploads and serves HTTP 206 Partial Content byte ranges so tapping any receipt seeks straight to the professor's exact second.",
      },
      {
        title: "Parallel Multilingual Subtitle Fan-Out & TTS",
        detail:
          "Translates finalized caption segments concurrently across active viewer language tracks via Groq (gpt-oss-120b with llama-3.3-70b-versatile fallback) and synthesizes on-demand spoken audio through Deepgram Aura-2.",
      },
      {
        title: "Single-Use WebSocket Host Tickets",
        detail:
          "Protects live host audio upgrades with session-scoped, cryptographically random 30-second single-use tickets issued via POST /sessions/{id}/ws-ticket, preventing JWT exposure in browser WebSocket URLs.",
      },
      {
        title: "Post-Lecture Study Packs",
        detail:
          "Triggers asynchronous Hangfire jobs when a session ends to compile timestamp-cited summaries and keyboard-operable flashcards anchored to the recording timeline.",
      },
      {
        title: "End-to-End Verification & WCAG 2.2 AA",
        detail:
          "Backed by 55 passing xUnit tests and 13 Playwright e2e suites with automated axe WCAG 2 A/AA, 2.1 AA, and 2.2 AA scans across seven routes and seven viewport widths (360px–1920px).",
      },
    ],
  },
  {
    slug: "ttwins-stitches",
    title: "T Twins Stitches",
    category: "E-Commerce",
    kind: "Contract",
    coreStack: [".NET 10", "React 19", "PostgreSQL", "Paystack"],
    image: "/ttwinsstitches-hd.png",
    description:
      "Production storefront and booking API for a Lagos tailoring house, featuring guest cart merging, stock reservation, and Paystack checkout.",
    longDescription:
      "Commissioned for Lagos-based luxury tailoring house T Twins Stitches, this full-stack commerce and booking platform powers catalogue browsing, variant-aware carts and wishlists, bespoke garment customisation, checkout, and studio fitting appointments. The backend is a .NET 10 Clean Architecture API using CQRS with MediatR, FluentValidation, AutoMapper, and Entity Framework Core with PostgreSQL, paired with a React 19, TypeScript, Vite, Zustand, and Tailwind CSS v4 storefront at www.ttwinsstitches.com. Authentication runs entirely through SameSite=Strict HttpOnly cookies with 60-second grace-window refresh-token rotation and theft detection, while anonymous shoppers receive an HMAC-signed guest_id cookie that merges their cart and wishlist into their account on login.",
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "C#",
      "PostgreSQL",
      "Entity Framework Core",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "AutoMapper",
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "Tailwind CSS v4",
      "Paystack",
      "Cloudinary",
      "Web Push (VAPID)",
      "MailKit",
      "Docker",
      "Railway",
      "Vercel",
    ],
    demoUrl: "https://www.ttwinsstitches.com",
    modules: [
      {
        title: "HMAC-Signed Guest Identity & Auto-Merge",
        detail:
          "Issues a 30-day HMAC-signed HttpOnly guest_id cookie on first visit so anonymous shoppers can build carts and variant-aware wishlists, then idempotently merges both into their account on registration or login.",
      },
      {
        title: "Cookie-First Auth & Theft Detection",
        detail:
          "Stores JWT access and SHA-256-hashed refresh tokens exclusively in SameSite=Strict HttpOnly cookies, rotating refresh tokens with a 60-second parallel-request grace window and revoking the full token chain if a retired token is replayed.",
      },
      {
        title: "Atomic Inventory Reservation & Checkout",
        detail:
          "Reserves size-level and product-total stock inside a single database transaction before order creation, computes tiered Lagos and nationwide delivery fees, and releases reserved inventory automatically when unpaid orders expire or cancel.",
      },
      {
        title: "Paystack & Bank-Transfer Payments",
        detail:
          "Supports Paystack hosted checkout with server-side amount verification and HMAC-SHA512 webhook confirmation alongside manual bank-transfer proof uploads and admin payment review workflows.",
      },
      {
        title: "Fitting Appointment Engine",
        detail:
          "Exposes 30-minute studio fitting slots and prevents double-booking through serializable transactions, filtered unique database indexes, and per-customer active appointment caps.",
      },
      {
        title: "Admin Web Push, Background Mail & Analytics",
        detail:
          "Delivers real-time VAPID Web Push notifications to admin devices on new orders, payments, and bookings, dispatches non-blocking transactional emails via MailKit, and aggregates paid revenue, top products, and customer spend.",
      },
    ],
  },
  {
    slug: "patchsignal",
    title: "PatchSignal",
    category: "DevTools",
    kind: "Hackathon",
    hackathonName: "Hacktoberfest Hack Day",
    coreStack: ["TypeScript", "Next.js 15", "Docker", "Gemma 4"],
    image: "/patchsignal.png",
    description:
      "Turns vague bug reports into isolated Docker test runs with deterministic Reproduced, Not reproduced, or Inconclusive verdicts.",
    longDescription:
      "PatchSignal's design thesis is that an AI-generated explanation is a hypothesis, while an observed execution result is evidence. Winner of Best Open-Source AI Project at the B54 Hacktoberfest Hack Day, FUNAAB, Abeokuta. Given a public GitHub repository, a bug report, and up to three screenshots, the backend uses open-weight Gemma 4 to extract structured, provenance-labelled evidence and open questions, pins the repository's default-branch commit, generates a candidate Vitest test, and executes target and control runs in a disposable Docker sandbox. Unit-tested deterministic rules, never the model, issue the final verdict, and every investigation ends in a markdown evidence package with a prefilled GitHub issue URL that a human files. The service is a Next.js 15 TypeScript API with Prisma and PostgreSQL, a from-scratch durable job queue with lease-based crash recovery, and a separately hosted token-authenticated Docker runner.",
    stack: [
      "TypeScript",
      "Next.js 15",
      "React 19",
      "Prisma",
      "PostgreSQL",
      "Gemma 4",
      "Gemini API",
      "Groq",
      "GitHub REST (Octokit)",
      "Cloudinary",
      "Docker",
      "Vitest",
      "Zod",
      "JWT",
      "Render",
      "DigitalOcean Droplet",
    ],
    demoUrl: "https://patchsignal-backend.onrender.com",
    backendUrl: "https://github.com/Oriolowo-Mustapha/PatchSignal----Backend",
    modules: [
      {
        title: "Evidence Extraction Pipeline",
        detail:
          "Seven-stage investigation flow — intake, analyze, inspect, hypothesize, run, package — with 202-accepted async analysis jobs consumed by a per-process background worker and SSE progress streaming.",
      },
      {
        title: "Deterministic Classification",
        detail:
          "Unit-tested rules decide the verdict: Reproduced requires the predicted assertion failure plus a passing control run, Not reproduced is explicitly annotated as proving no absence, and Inconclusive is a first-class honest outcome.",
      },
      {
        title: "Sandboxed Untrusted Execution",
        detail:
          "Every run executes in a fresh Docker container with no network, a non-root UID, dropped capabilities, CPU, memory, and PID limits, a 120-second kill, and a read-only test mount — coordinated by a separate token-authenticated runner service.",
      },
      {
        title: "Durable Postgres Job Queue",
        detail:
          "A written-from-scratch queue with compare-and-swap lease claims, two-minute leases, expired-lease recovery, and atomic one-transaction completion so a stale worker can never overwrite a newer result.",
      },
      {
        title: "Prompt-Injection Defence",
        detail:
          "Untrusted report text and repository content are wrapped as data the model is instructed never to follow, the model has no write tools, and every extraction is Zod-validated with a bounded correction-feedback loop and 25-second deadlines.",
      },
      {
        title: "Human-in-the-Loop Filing",
        detail:
          "Nothing is ever auto-posted to GitHub; the API returns a prefilled issue-creation URL so a maintainer reviews and files every issue themselves.",
      },
      {
        title: "Open-Source Model Strategy",
        detail:
          "Runs Apache-2.0 open-weight Gemma 4 via the Gemini API with a Groq fallback for live-demo reliability, keeping the reasoning layer self-hostable and free of vendor lock-in.",
      },
    ],
  },
  {
    slug: "farmhand",
    title: "FarmHand",
    category: "AgriTech",
    kind: "Hackathon",
    hackathonName: "DevFest Abeokuta Buildathon",
    coreStack: [".NET 10", "PostgreSQL", "Flutterwave", "Gemini"],
    image: "/farmhand.png",
    description:
      "Multilingual livestock health platform linking Nigerian farmers to vets with structured triage reports and verified consultation payments.",
    longDescription:
      "FarmHand, built by Team HackForge for the DevFest Abeokuta 2026 Buildathon (theme: Build. Secure. Scale.), took 3rd place from the summit's field of teams. Farmers record a concern once using text, manual counts, photos, or voice notes in English, Yoruba, Hausa, Igbo, or Nigerian Pidgin, and Gemini with a Groq fallback structures it into fields and a source-labelled urgency assessment against a deterministic rule baseline, with the farmer reviewing and correcting before anything is confirmed. High and critical confirmations open a case file that carries into an open or targeted vet request, atomic vet acceptance, a server-generated consultation fee quote, Flutterwave payment with server-side verification and signature-checked webhooks, and a vet-authored treatment plan with dated steps and follow-ups. The platform is .NET 10 Clean Architecture with CQRS via MediatR, a Next.js 16 same-origin BFF that keeps tokens in HttpOnly cookies, PostgreSQL 18, AES-256-GCM field encryption, and an installable offline-capable PWA backed by 99 passing tests, production configuration guards, k6 load benchmarks, and a Docker Compose reference deployment behind Caddy TLS.",
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "C#",
      "Entity Framework Core 10",
      "PostgreSQL 18",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "Gemini",
      "Groq",
      "Flutterwave",
      "Brevo",
      "Spitch STT/TTS",
      "AES-256-GCM",
      "Next.js 16",
      "React 19",
      "TanStack Query",
      "Zod",
      "Tailwind CSS 4",
      "Docker",
      "Caddy",
      "xUnit",
      "Playwright",
    ],
    demoUrl: "https://team-hack-forge.vercel.app",
    backendUrl: "https://github.com/Oriolowo-Mustapha/Team-HackForge",
    modules: [
      {
        title: "Responsible AI Reporting",
        detail:
          "Reports accept free text, explicit manual field counts, photos, and voice notes across five Nigerian languages. Every AI contribution is source-labelled against a deterministic rule baseline, farmer wording is preserved, and a farmer override can only raise urgency, never lower it.",
      },
      {
        title: "Veterinary Coordination",
        detail:
          "Open or targeted vet requests with atomic acceptance, a database-enforced single active request per incident, farmer contacts hidden on open requests, and assigned-vet case access.",
      },
      {
        title: "Consultation Payments",
        detail:
          "Server-generated fee quotes, idempotent Flutterwave payment initiation, server-side verification of status, amount, and currency, and a signature-verified webhook with independent transaction re-verification.",
      },
      {
        title: "Treatment Plans and Follow-up",
        detail:
          "Vet-authored treatment plans with dated schedule items and step-completion tracking; completing a paid consultation requires a verified payment.",
      },
      {
        title: "Security by Construction",
        detail:
          "Same-origin BFF with HttpOnly cookies and CSRF checks, JWT refresh-token rotation with reuse detection, AES-256-GCM encryption of payout account numbers, magic-byte upload validation, and configuration guards that refuse to boot with demo modes enabled.",
      },
      {
        title: "Offline-Capable PWA",
        detail:
          "Installable service worker with owner-filtered on-device report drafts in IndexedDB, a public offline fallback page, and truthful storage and logout failure reporting.",
      },
      {
        title: "Verification and Operations",
        detail:
          "99 passing tests including 57 integration tests against real PostgreSQL and 18 Playwright e2e flows, k6 benchmarks with zero unexpected errors at up to 50 virtual users, a scripted database restore drill, and a documented migration and rollback runbook.",
      },
    ],
  },
  {
    slug: "agroguardian-ai",
    title: "AgroGuardian AI",
    category: "AgriTech",
    kind: "Hackathon",
    hackathonName: "G-SPARK Summit 1.0",
    coreStack: ["Node.js", "TypeScript", "MongoDB", "BullMQ"],
    image: "/agroguardian.webp",
    description:
      "Climate-smart farming backend with multimodal crop diagnostics, risk modeling, and EXIF-verified carbon credit tracking.",
    longDescription:
      "AgroGuardian AI is an enterprise-grade AgriTech backend platform engineered to bridge smallholder farming, multi-modal veterinary and agronomy intelligence, and the voluntary carbon-credit economy. It provides automated farm operations with instant visual diagnostics, climate-risk modeling conditioned on soil and irrigation, autonomous carbon measurement, reporting, and verification through EXIF-geofenced photographic proof, and a dynamic Resilience Score from 0–100. The backend uses Node.js, TypeScript, Express 5, MongoDB, Redis, and BullMQ. At the G-SPARK Summit 1.0 hackathon at FUNAAB, Abeokuta, AgroGuardian AI took 2nd runner-up and the ₦200,000 prize.",
    stack: [
      "TypeScript",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "Redis",
      "BullMQ",
      "Gemini 1.5 Flash",
      "GPT-4o",
      "Zod",
      "JWT",
      "Passport.js",
      "Google OAuth 2.0",
      "BCrypt.js",
      "RBAC",
      "Cloudinary",
      "Multer",
      "Winston",
      "React",
      "Vite",
      "Tailwind CSS",
    ],
    demoUrl: "https://agroguardian-frontend.vercel.app",
    backendUrl: "https://github.com/Adeyemiadigun/AgroGuardian_AI",
    modules: [
      {
        title: "Carbon Credit & MRV Engine",
        detail:
          "Quantifies sequestration from farm area, regional climate coefficients, soil texture, crop multipliers, and practice duration. Validates additionality and photographic proof with EXIF GPS and timestamp checks, while scheduled BullMQ workers accrue verified balances.",
      },
      {
        title: "Soil-Aware Climate Oracle",
        detail:
          "Computes drought, flood, heat, pest, and disease exposure using soil drainage and irrigation context. Generates hourly planting, spraying, and harvesting viability flags from wind, precipitation, and soil-temperature thresholds.",
      },
      {
        title: "AI Veterinary & Plant Clinic",
        detail:
          "Analyzes crop and livestock images to assess disease severity and generate structured remediation protocols. Uses species-specific diagnostic routing, quarantine guidance, vaccination planning, and contextual follow-up threads.",
      },
      {
        title: "Resilience Scoring Engine",
        detail:
          "Produces a 0–100 Resilience Score from farm management, climate adaptation, and biodiversity measures. The score turns regenerative practices into bankable data for micro-lenders and crop insurers.",
      },
      {
        title: "Livestock Lifecycle OS",
        detail:
          "Provisions breeding milestones, nutrition checks, birthing preparation, and postpartum tracking. Cron-driven BullMQ workers schedule feeding reminders, deworming cycles, and vaccinations.",
      },
    ],
  },
  {
    slug: "verilens",
    title: "VeriLens",
    category: "AI · Verification",
    image: "/verilens.webp",
    description:
      "Production-grade multimodal fact-checking engine that cross-examines claims and images against live reporting, then returns an explainable Real, Fake, or Suspicious verdict with a 0–100 credibility score.",
    longDescription:
      "VeriLens is an AI-driven fact-checking engine that treats verification as active cross-examination rather than black-box classification. It retrieves contemporaneous reporting, checks contextual consistency between text claims and accompanying imagery, and generates transparent rationales backed by primary sources. The TypeScript and Express backend combines GPT-4o-mini, Gemini 2.5 Flash, SerpAPI news retrieval, Cloudinary media handling, and deterministic scoring. JWT authentication, refresh-token rotation, and role-based access protect user histories and administrative controls.",
    stack: [
      "TypeScript",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "GPT-4o-mini",
      "Gemini 2.5 Flash",
      "SerpAPI",
      "Cloudinary",
      "Multer",
      "Brevo",
      "JWT",
      "Bcrypt",
      "RBAC",
      "Winston",
      "HTML5",
      "Tailwind CSS",
      "Vanilla JavaScript",
    ],
    demoUrl: "https://verilens-frontend.pxxl.click",
    backendUrl: "https://github.com/Oriolowo-Mustapha/VeriLens",
    frontendUrl:
      "https://github.com/Oriolowo-Mustapha/VeriLens-Frontend",
    modules: [
      {
        title: "Multimodal Claim Verification",
        detail:
          "Accepts claim text and optional JPG, PNG, or WebP evidence, then returns a Real, Fake, or Suspicious verdict with a 0–100 credibility score and an explainable journalistic breakdown.",
      },
      {
        title: "Live Journalism Cross-Referencing",
        detail:
          "Extracts high-signal keywords, queries SerpAPI Google News, and evaluates publisher identity, timestamps, consensus, and contradictions across contemporaneous reporting.",
      },
      {
        title: "Multi-LLM Fallback Architecture",
        detail:
          "Routes requests first to GPT-4o-mini and falls back to Gemini 2.5 Flash during rate limits or network failures. Strict JSON-schema validation prevents AI formatting drift.",
      },
      {
        title: "Forensic Image Alignment",
        detail:
          "Streams uploads through Cloudinary and assesses whether imagery genuinely depicts the claimed event, including temporal inconsistencies and synthetic-generation artifacts.",
      },
      {
        title: "Deterministic Scoring",
        detail:
          "Combines text confidence and visual alignment with a 60/40 weighted formula. Scores below 30 classify as Fake, 30–64 as Suspicious, and 65 or higher as Real, with overrides for verified debunks.",
      },
      {
        title: "Enterprise Security",
        detail:
          "Uses short-lived access tokens, seven-day refresh-token rotation, Bcrypt hashing, email verification, password reset, and role-based access control.",
      },
      {
        title: "History and Administration",
        detail:
          "Persists queries, model outputs, sources, breakdowns, confidence scores, and timestamps. Role-checked administrative routes support account auditing and permission promotion.",
      },
    ],
  },
  {
    slug: "ajocore",
    title: "AjoCore",
    category: "Fintech",
    kind: "Hackathon",
    coreStack: [".NET 10", "PostgreSQL", "Hangfire", "Nomba API"],
    image: "/ajocore-hd.png",
    description:
      "Digitises cooperative Ajo, Esusu, and Adashe savings with dedicated virtual accounts, webhook contribution tracking, and automated payouts.",
    longDescription:
      "AjoCore modernises informal cooperative savings with a secure, transparent, and automated REST API. It supports ROSCA, ASCA, and personal saving cycles, automated Nomba virtual-account provisioning, HMAC-verified webhook contribution recording, idempotent payouts, and role-specific financial dashboards. The backend uses Clean Architecture across Domain, Application, Infrastructure, Persistence, and API layers, with CQRS via MediatR, FluentValidation, AutoMapper, Entity Framework Core with PostgreSQL, Hangfire, Serilog, Docker, Railway hosting, and a Vercel frontend.",
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "C#",
      "PostgreSQL",
      "Entity Framework Core",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "AutoMapper",
      "Hangfire",
      "Nomba API",
      "Brevo",
      "NSwag",
      "OpenAPI",
      "Serilog",
      "Docker",
      "Railway",
      "React 19",
      "TanStack Query",
      "Tailwind CSS v4",
      "Framer Motion",
      "Zod",
    ],
    demoUrl: "https://ajo-core-frontend-eta.vercel.app",
    backendUrl: "https://github.com/Oriolowo-Mustapha/AjoCore---Backend",
    modules: [
      {
        title: "Multi-Scheme Saving Cycles",
        detail:
          "Supports ROSCA rotation, ASCA accumulation, and personal savings goals, including maturity payouts, payout-order management, and early liquidation with a 5% penalty.",
      },
      {
        title: "Cooperative Group Management",
        detail:
          "Provides group creation, invite links, direct and batch member additions, join requests, approvals, deactivation, removals, and date-filtered ledger views.",
      },
      {
        title: "Virtual Account Provisioning",
        detail:
          "Automatically provisions a dedicated Nomba virtual account for each member-cycle combination, so contributions are recorded by transferring money rather than entering records manually.",
      },
      {
        title: "Webhook Contribution Recording",
        detail:
          "Validates Nomba payloads with HMAC signatures and timestamps, enforces idempotency, records matching contributions in real time, and automatically reverses mismatched amounts.",
      },
      {
        title: "Automated Payout Disbursement",
        detail:
          "Runs a daily Hangfire liquidation sweep for ROSCA, ASCA, and personal-cycle payouts. Transfers are idempotent, bank details are validated, and members receive payout notifications.",
      },
      {
        title: "Contribution Reminders",
        detail:
          "Runs a daily Hangfire reminder service that emails members whose contributions are due within the next one to two days.",
      },
      {
        title: "Authentication and Authorisation",
        detail:
          "Provides registration, email verification, JWT access and refresh-token rotation, password recovery, BVN-backed KYC, and Trader, CooperativeAdmin, and SystemAdmin access controls.",
      },
      {
        title: "Financial Dashboards",
        detail:
          "Shows trader balances, cooperative and cycle aggregates, contribution and payout ledgers, system-wide statistics, live Nomba wallet balances, and controlled withdrawals.",
      },
      {
        title: "Profiles and Bank Services",
        detail:
          "Supports role-based profile management, payout-bank updates, Nigerian bank listings, and account-name verification before payout details are saved.",
      },
      {
        title: "Reversal Engine",
        detail:
          "Creates reversal-ledger entries for mismatched contributions, validates destination bank details, executes refunds, and sends an itemised HTML explanation.",
      },
    ],
  },
  {
    slug: "skill-matrix-2",
    title: "Skill-Matrix 2.0",
    category: "EdTech · AI",
    image: null,
    description:
      "Production-grade, multi-tenant skill-management platform with AI-generated assessments, sandboxed code execution in six languages, gamification, and personalised improvement plans.",
    longDescription:
      "Skill Matrix 2.0 assesses, tracks, and grows employee technical competencies through Groq-generated multiple-choice and coding assessments, Judge0 execution with hidden test cases, concept-level gap analysis, and AI-generated four-week improvement plans enriched with YouTube tutorials. It supports Learner, Manager, Admin, and SuperAdmin roles, organisation analytics, XP and streak gamification, Hangfire reminders, Brevo email, Cloudinary media, Google OAuth, and Scalar API documentation. The backend uses Clean Architecture, CQRS with MediatR, repository and unit-of-work persistence, FluentValidation, and Entity Framework Core with PostgreSQL.",
    stack: [
      "C#",
      "ASP.NET Core 8",
      "PostgreSQL",
      "Entity Framework Core 8",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "Groq AI",
      "Judge0",
      "Hangfire",
      "Brevo",
      "Cloudinary",
      "YouTube Data API",
      "JWT",
      "Google OAuth 2.0",
      "BCrypt",
      "Scalar",
      "OpenAPI",
    ],
    backendUrl: "https://github.com/Oriolowo-Mustapha/Skill-Matrix-2.0",
    modules: [
      {
        title: "AI Skill Assessments",
        detail:
          "Generates tailored multiple-choice and coding assessments with concept tags, realistic time limits, autosaved responses, targeted re-assessments, and proficiency-level progression checks.",
      },
      {
        title: "Judge0 Code Execution",
        detail:
          "Wraps user solutions in language-specific harnesses for six languages, submits Base64 code to Judge0, polls for completion, maps compiler errors to user lines, and scores visible and hidden tests.",
      },
      {
        title: "Gamification Engine",
        detail:
          "Awards XP, resolves levels, tracks daily streaks with freeze and repair mechanics, and supports organisation leaderboards, badges, peer endorsements, and activity logging.",
      },
      {
        title: "Career Paths and Tracks",
        detail:
          "Manages career paths, specialised tracks, required skills, target proficiency levels, AI-generated catalogues, assignments, and cover images.",
      },
      {
        title: "AI Improvement Plans",
        detail:
          "Groups assessment misses by concept, generates structured four-week plans, fetches tutorial videos, links official documentation, and tracks task completion.",
      },
      {
        title: "Multi-Tenant Organisations",
        detail:
          "Supports organisation registration, team invitations, member profiles, skill coverage analytics, completion rates, and proficiency distribution across Learner, Manager, Admin, and SuperAdmin roles.",
      },
      {
        title: "Authentication and Security",
        detail:
          "Provides JWT authentication, Google OAuth, email verification, password reset, role-based authorisation, Bcrypt hashing, webhook-secret validation, and centralised error handling.",
      },
      {
        title: "Automated Email",
        detail:
          "Sends verification, password-reset, and weekly pending-assessment reminder emails through Brevo using a Hangfire recurring job.",
      },
      {
        title: "External Integrations",
        detail:
          "Accepts authenticated LMS webhooks, enriches plans through the YouTube Data API, and manages media uploads through Cloudinary.",
      },
      {
        title: "Dashboards and Analytics",
        detail:
          "Shows personal skills, streaks, XP, pending assessments, and organisation-wide coverage, completion, and proficiency metrics.",
      },
    ],
  },
  {
    slug: "resumeefy-jobs-backend",
    title: "Resumeefy Jobs Backend",
    category: "Jobs · Backend",
    kind: "Contract",
    image: null,
    backendOnly: true,
    description:
      "A scalable Node.js (Express) REST API for a job board platform, featuring JWT auth, role-based access, background processing with BullMQ, and Google OAuth.",
    longDescription:
      "Built with clean architecture, this backend supports Admin, Employer, and Job Seeker workflows. It includes production-grade features like refresh token rotation, email verification, Swagger documentation, and robust security protections. Background tasks for emails and maintenance are handled asynchronously using BullMQ and Redis.",
    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "BullMQ",
      "Redis",
      "JWT",
      "Google OAuth",
      "Swagger",
      "Cloudinary",
    ],
    modules: [
      {
        title: "Multi-Role Marketplace",
        detail:
          "Comprehensive workflows for Admins, Employers, and Job Seekers with dedicated dashboard logic.",
      },
      {
        title: "Advanced Auth & RBAC",
        detail:
          "Secure JWT implementation with refresh token rotation, Google OAuth, and granular role permissions.",
      },
      {
        title: "Background Processing",
        detail:
          "Reliable async task management using BullMQ and Redis for system notifications and maintenance.",
      },
      {
        title: "Security & Documentation",
        detail:
          "Hardened API with automated security middleware and full Swagger/OpenAPI documentation.",
      },
    ],
  },
  {
    slug: "fevm-lost-found",
    title: "FEVM Lost & Found Engine",
    category: "Blockchain · AI",
    image: null,
    backendOnly: true,
    description:
      "A decentralised lost-and-found matching engine for the Filecoin EVM (FEVM). It uses Gemini AI for semantic and visual matching of items reported on-chain.",
    longDescription:
      "This automated agent monitors FEVM smart contracts for LOST and FOUND reports, fetching images from IPFS to perform high-confidence (95%+) multi-modal analysis using Google Gemini. Confirmed matches are recorded back on-chain via signed transactions, creating a tamper-resistant, automated recovery system.",
    stack: [
      "Node.js",
      "FEVM",
      "Solidity",
      "Gemini AI",
      "Ethers.js",
      "IPFS",
      "Pinata",
      "Express",
    ],
    backendUrl: "https://github.com/Oriolowo-Mustapha/Dl-F",
    modules: [
      {
        title: "AI Matching Agent",
        detail:
          "Multi-modal engine using Gemini to perform semantic and visual analysis for high-confidence matching.",
      },
      {
        title: "On-Chain Automation",
        detail:
          "Watches FEVM smart contracts for events and automatically records verified matches back to the blockchain.",
      },
      {
        title: "IPFS Integration",
        detail:
          "Securely pins item images to IPFS via Pinata for decentralised storage and AI vision retrieval.",
      },
      {
        title: "Smart Contract Layer",
        detail:
          "Solidity-based registry on Filecoin EVM that handles tamper-resistant storage of reported items.",
      },
    ],
  },
  {
    slug: "gatepass-system",
    title: "Gatepass System",
    category: "Security · Access",
    image: "/gatepass.webp",
    description:
      "A secure, role-based Gatepass Management REST API and frontend built with .NET 10 and Clean Architecture. It manages controlled organisation access via unique QR codes, visitor tracking, and automated security workflows.",
    longDescription:
      "Gatepass System is an enterprise-grade solution for managing organisational security and visitor movement. It features a modern, responsive UI built with Tailwind CSS and a robust .NET 10 backend. The system supports multi-role access (Administrator, Host, Security), real-time QR code verification via device cameras, and comprehensive reporting on visitor logs and overstay alerts.",
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "PostgreSQL",
      "EF Core",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "Tailwind CSS",
      "Vanilla JavaScript",
      "QR Scanner",
    ],
    demoUrl: "https://gatepass-code-generator-system-fron.vercel.app",
    backendUrl:
      "https://github.com/Oriolowo-Mustapha/Gatepass-Code-Generator-System",
    frontendUrl:
      "https://github.com/Oriolowo-Mustapha/Gatepass-Code-Generator-System-Frontend",
    modules: [
      {
        title: "QR Code Generation & Scanning",
        detail:
          "Automated QR code generation for approved requests with built-in camera scanning for instant security verification.",
      },
      {
        title: "Visitor Tracking & Logs",
        detail:
          "Real-time monitoring of visitor check-in/check-out status with automated movement tracking and daily log reporting.",
      },
      {
        title: "Role-Based Security",
        detail:
          "Granular access control for Admins, Hosts, and Security personnel, featuring JWT-based authentication and secure password recovery.",
      },
      {
        title: "Clean Architecture",
        detail:
          "Built with MediatR (CQRS) and Clean Architecture principles to ensure scalability, testability, and maintainable code structure.",
      },
    ],
  },
  {
    slug: "instasafe",
    title: "InstaSafe",
    category: "Fintech · Escrow",
    kind: "Hackathon",
    coreStack: [".NET 10", "Paystack", "OpenWA", "Azure"],
    image: "/instasafe-hd.png",
    description:
      "Escrow backend for Nigerian social commerce holding buyer funds safely until OTP delivery, backed by a Groq WhatsApp ordering bot.",
    longDescription:
      "InstaSafe is a production-grade escrow API for vendors selling over WhatsApp and Instagram. It holds buyer funds after successful Paystack payments, releases them after OTP- or rider-verified delivery, and manages disputes, refunds, and automated payouts end to end. I designed and built the backend from scratch with .NET 10 and ASP.NET Core using Clean Architecture, CQRS with MediatR, FluentValidation, AutoMapper, Entity Framework Core with PostgreSQL, and 222 passing unit, domain, and integration tests. The system integrates Paystack, OpenWA WhatsApp, Groq AI, and Brevo, and is deployed to Azure App Service with a self-hosted OpenWA gateway on an Azure virtual machine.",
    stack: [
      ".NET 10",
      "ASP.NET Core",
      "C#",
      "PostgreSQL",
      "Entity Framework Core",
      "MediatR",
      "CQRS",
      "FluentValidation",
      "AutoMapper",
      "JWT",
      "Paystack",
      "OpenWA",
      "Groq AI",
      "Brevo",
      "Serilog",
      "Azure Application Insights",
      "Swagger",
      "OpenAPI",
      "xUnit",
      "Docker",
      "Azure App Service",
      "Azure Virtual Machine",
      "Vercel",
    ],
    demoUrl: "https://instasafe-six.vercel.app",
    backendUrl: "https://github.com/Oriolowo-Mustapha/Insta-Safe----Backend",
    modules: [
      {
        title: "Escrow Payment Lifecycle",
        detail:
          "Manages Draft, AwaitingPayment, Held, Delivered, and Released states, with Refunded, Disputed, and Cancelled exits. Amounts are handled in kobo to avoid floating-point errors.",
      },
      {
        title: "Dual Delivery Confirmation",
        detail:
          "Supports rider OTP confirmation with instant delivery-fee payout and a 24-hour vendor inspection window, plus buyer-code self-delivery with a 24-hour automatic-release backstop.",
      },
      {
        title: "WhatsApp Ordering Chatbot",
        detail:
          "Guides vendors through conversational order creation with intent classification, mid-flow corrections, resumable drafts, live bank-holder verification, and deterministic validation before any state changes.",
      },
      {
        title: "Paystack Financial Integration",
        detail:
          "Handles hosted checkout, webhook verification, vendor and rider transfers, refunds, real-time bank resolution, dedicated virtual accounts, and Nigeria’s bank list.",
      },
      {
        title: "Multi-Role Authentication",
        detail:
          "Provides JWT authentication for vendors, dispatch riders, and admins with role-scoped endpoints, audience-specific DTOs, reflection-tested PII controls, and server-side ownership enforcement.",
      },
      {
        title: "Background Workers",
        detail:
          "Uses a 15-second outbox publisher for WhatsApp and email notifications and a five-minute release worker for orders whose inspection or backstop windows have elapsed.",
      },
      {
        title: "Public Order Tracking",
        detail:
          "Offers anonymous credential-free tracking by order number or Paystack reference, showing status transitions while exposing only PII-stripped order data.",
      },
      {
        title: "Email Notifications",
        detail:
          "Sends payment receipts, order-status updates, and verification codes through Brevo SMTP.",
      },
      {
        title: "Admin Operations",
        detail:
          "Exposes statistics, vendor and order search, dispute management, manual refunds, force-release, payout retries, chat audits, webhook replay, and outbox-error inspection.",
      },
      {
        title: "Observability",
        detail:
          "Uses JSON-structured Serilog logging, file sinks on App Service, health checks, and optional Azure Application Insights telemetry and tracing.",
      },
    ],
  },
  {
    slug: "dear-applicant",
    title: "Dear Applicant",
    category: "Developer Tools",
    kind: "Product",
    coreStack: ["Next.js 16", "TypeScript", "Supabase", "Web Crypto"],
    image: "/dear-applicant.png",
    description:
      "A privacy-first, animated job and hackathon year-in-review that classifies Gmail metadata locally in the browser with AES-256-GCM encryption.",
    longDescription:
      "Dear Applicant is a live consumer web product that turns a year of job applications, interviews, rejections, and hackathon submissions into a shareable animated story. Designed around strict privacy, the browser connects directly to Gmail with read-only scoped queries, classifies emails deterministically on-device, and encrypts in-memory metadata with non-exportable Web Crypto AES-256-GCM keys—zero inbox text ever touches the server. Optional shareable links (/recap/<id>) persist only aggregate totals, year, and persona title in Supabase Postgres with Row Level Security, SHA-256 deletion tokens, 7-day auto-expiry, and per-IP rate limiting. It also features an /admin observability dashboard and an automatic free-tier AI commentary fallback chain across OpenRouter, Groq, and Gemini.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Row Level Security",
      "Web Crypto API",
      "Gmail API",
      "Google OAuth 2.0",
      "OpenRouter",
      "Groq",
      "Gemini API",
      "Playwright",
      "WebKit",
      "Vercel",
    ],
    demoUrl: "https://dearapplicant.live",
    backendUrl: "https://github.com/Oriolowo-Mustapha/Dear-Applicant",
    modules: [
      {
        title: "Client-Side Gmail Scanner",
        detail:
          "Runs paced metadata-only Gmail queries across Primary, Updates, and Sent folders with deduplication, shared backoff retries, and deterministic job and hackathon classification entirely inside the browser.",
      },
      {
        title: "In-Browser Web Crypto Privacy",
        detail:
          "Generates non-exportable AES-256-GCM keys per scan to encrypt subject metadata and keyed grouping tags, automatically clearing results on close or after five minutes of inactivity.",
      },
      {
        title: "Opt-In 7-Day Shareable Recaps",
        detail:
          "Stores only aggregate counts, year, and persona title in Supabase Postgres under strict RLS with SHA-256 hashed deletion tokens, scheduled 10-minute cleanup, and per-IP rate limiting.",
      },
      {
        title: "Multi-Provider AI Commentary",
        detail:
          "Streams bodyless requests to generate fictional recap commentary with automatic timeout failover across OpenRouter (Nemotron), Groq (GPT-OSS-20B), Gemini Flash-Lite, and built-in local decks.",
      },
      {
        title: "Animated Story & Audio Player",
        detail:
          "Pairs choreographed recap slides and custom soundtrack cues with reduced-motion defaults, downloadable PNG summary posters, and Nigerian-flavored persona roasts.",
      },
      {
        title: "Observability & Automated QA",
        detail:
          "Includes an HttpOnly cookie-protected /admin dashboard for live presence and provider health, verified by unit tests, Playwright Chrome/WebKit e2e suites, and a 1,000-inbox synthetic simulation.",
      },
    ],
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof projects)[number]["slug"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Curated homepage showcase: hackathon builds + T Twins Stitches contract. */
export const showcaseSlugs = [
  "medloop-ai",
  "ttwins-stitches",
  "dear-applicant",
  "levvy",
  "patchsignal",
  "farmhand",
  "agroguardian-ai",
  "ajocore",
  "instasafe",
] as const satisfies readonly ProjectSlug[];

export const showcaseProjects: readonly Project[] = showcaseSlugs.flatMap(
  (slug) => {
    const found = getProject(slug);
    return found ? [found] : [];
  },
);

/** Homepage selection, independent of the full index order. */
export const featuredSlugs = showcaseSlugs;
