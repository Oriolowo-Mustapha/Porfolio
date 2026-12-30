export type SidequestHighlight = {
  label: string;
  value: string;
};

export type Sidequest = {
  slug: string;
  number: string;
  title: string;
  status: string;
  domain: string;
  image: string;
  tagline: string;
  description: string;
  highlights: readonly SidequestHighlight[];
  stack: readonly string[];
  demoUrl: string;
  sourceUrl: string;
};

export const sidequests = [
  {
    slug: "dear-applicant",
    number: "01",
    title: "Dear Applicant",
    status: "Live · 2026",
    domain: "dearapplicant.live",
    image: "/dear-applicant.png",
    tagline:
      "Your 2026 job hunt and hackathon year, wrapped privately in the browser.",
    description:
      "An animated year-in-review that connects read-only to Gmail, classifies applications and hackathon outcomes locally with non-exportable Web Crypto AES-256-GCM keys, and keeps inbox text off the server. Optional share links store only aggregate totals in Supabase with RLS and auto-expire in seven days.",
    highlights: [
      {
        label: "Zero-server inbox privacy",
        value: "AES-256-GCM Web Crypto keys",
      },
      {
        label: "Opt-in 7-day share links",
        value: "Supabase RLS + SHA-256 revoke tokens",
      },
      {
        label: "Resilient AI commentary",
        value: "OpenRouter, Groq, Gemini & local fallback",
      },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase RLS",
      "Web Crypto",
      "Gmail API",
      "Playwright",
    ],
    demoUrl: "https://dearapplicant.live",
    sourceUrl: "https://github.com/Oriolowo-Mustapha/Dear-Applicant",
  },
] as const satisfies readonly Sidequest[];
