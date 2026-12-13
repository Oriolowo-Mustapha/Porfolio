"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import type { Project } from "@/lib/projects";

const HACKATHON_TERMS = [
  "10Alytics Global Hackathon 2026",
  "DevFest Abeokuta 2026 Buildathon",
  "B54 Hacktoberfest Hack Day",
  "HackGlobal 2026",
  "Polaris School of Technology",
  "G-SPARK Summit 1.0",
  "Team HackForge",
];

const ARCH_TERMS = [
  "Clean Architecture",
  "GroundingVerifier",
  "ASP.NET Core Minimal APIs",
  "Partial Content",
  "Transaction Pooler",
  "SameSite=Strict",
  "HttpOnly cookies",
  "HttpOnly",
  "SHA-256",
  "HMAC-SHA512",
  "HMAC-signed",
  "AES-256-GCM",
  "WCAG 2.2 AA",
  "WebSockets",
  "MediatR",
  "CQRS",
  "NAFDAC",
  "FEFO",
  "RBAC",
  "PWA",
];

const METRIC_PATTERN =
  /(?:₦|\$)[\d,]+(?:\.\d+)?[BMK]?|\b\d+(?:\.\d+)?%\s*(?:to\s*\d+(?:\.\d+)?%)?|±\d+ms|\bHTTP\s+\d{3}\b|\b\d+\.\d+\s*ROC-AUC\b|\b\d+\s+(?:passing|xUnit|Playwright|geolocated|real|Nigerian|registered|virtual)\s+[a-zA-Z0-9.+ -]{1,22}\b|\b(?:6th overall|3rd place|2nd runner-up|Top 11 finalist|10,324|1,194)\b/gi;

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function splitParagraphs(text: string): string[] {
  const sentences = text
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z'"])/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentences.length <= 2) return sentences;

  const paragraphs: string[] = [sentences[0]];
  for (let i = 1; i < sentences.length; i += 2) {
    paragraphs.push(sentences.slice(i, i + 2).join(" "));
  }
  return paragraphs;
}

function highlightSentence(
  text: string,
  stackTerms: readonly string[],
): ReactNode[] {
  const amberSet = new Set(HACKATHON_TERMS.map((t) => t.toLowerCase()));
  const inkSet = new Set(
    [...ARCH_TERMS, ...stackTerms].map((t) => t.toLowerCase()),
  );

  const quotedTerms = text.match(/'[^']{2,42}'/g) ?? [];
  for (const q of quotedTerms) amberSet.add(q.toLowerCase());

  const literalTerms = Array.from(
    new Set([...HACKATHON_TERMS, ...quotedTerms, ...ARCH_TERMS, ...stackTerms]),
  )
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length);

  const literalSource = literalTerms.map(escapeRegex).join("|");
  const combined = literalSource
    ? new RegExp(`(${METRIC_PATTERN.source}|${literalSource})`, "gi")
    : METRIC_PATTERN;

  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of text.matchAll(combined)) {
    const start = match.index ?? 0;
    const token = match[0];

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    const lower = token.toLowerCase();
    if (amberSet.has(lower)) {
      parts.push(
        <strong
          key={`a-${key++}`}
          className="font-semibold text-signal-deep"
        >
          {token}
        </strong>,
      );
    } else if (inkSet.has(lower)) {
      parts.push(
        <strong key={`i-${key++}`} className="font-semibold text-ink">
          {token}
        </strong>,
      );
    } else {
      parts.push(
        <strong key={`m-${key++}`} className="font-semibold text-signal">
          {token}
        </strong>,
      );
    }

    lastIndex = start + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

/**
 * Editorial multi-color overview formatter for case studies.
 * Breaks long descriptions into scannable paragraphs and highlights metrics
 * in ember, competitions/quotes in amber, and core architecture/stack in ink.
 */
export function RichOverview({ project }: { project: Project }) {
  const paragraphs = splitParagraphs(project.longDescription);

  return (
    <div className="space-y-4">
      {paragraphs.map((para, i) => (
        <motion.p
          key={`${project.slug}-p-${i}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.34,
            delay: Math.min(i * 0.08, 0.3),
            ease: [0.16, 1, 0.3, 1],
          }}
          className={
            i === 0
              ? "border-l-2 border-signal pl-4 text-[1.06rem] font-medium leading-relaxed text-ink"
              : "text-base leading-[1.78] text-ink-muted"
          }
        >
          {highlightSentence(para, project.stack)}
        </motion.p>
      ))}
    </div>
  );
}
