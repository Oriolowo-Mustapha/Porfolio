"use client";

import { useActionState, useState } from "react";
import { Check, Copy } from "lucide-react";

import { sendMessage, type ContactState } from "@/app/actions/contact";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SocialLink, socialLinks } from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label as FieldLabel } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

const initial: ContactState = { status: "idle" };

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  { label: "WhatsApp", value: "+234 703 160 2720", href: site.whatsapp },
] as const;

export function Contact() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(site.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section aria-labelledby="contact-heading">
      <h2
        id="contact-heading"
        className="font-display max-w-2xl text-4xl font-bold text-ink sm:text-5xl"
      >
        Let&rsquo;s work together
      </h2>
      <p className="mt-3 max-w-xl text-base text-ink-muted sm:text-lg">
        Open to full-time roles, backend contracts, and product builds. Reach
        out directly or send a short brief below.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <h3 className="text-sm font-semibold text-ink">Direct</h3>
          <dl className="mt-5 space-y-5">
            {channels.map((c) => (
              <div key={c.label}>
                <dt className="text-xs font-medium text-ink-faint">{c.label}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2.5">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      c.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="link-underline text-base font-medium text-ink"
                  >
                    {c.value}
                  </a>
                  {c.label === "Email" ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="pressable inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-raised px-2.5 py-1 text-xs font-medium text-ink-muted hover:border-signal hover:text-signal"
                    >
                      {copied ? (
                        <>
                          <Check className="size-3 text-signal" aria-hidden />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" aria-hidden />
                          Copy
                        </>
                      )}
                    </button>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <h3 className="text-sm font-semibold text-ink">Social</h3>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => (
                <SocialLink
                  key={social.network}
                  network={social.network}
                  label={social.label}
                  href={social.href}
                />
              ))}
            </div>
          </div>

          <p className="mt-10 text-sm text-ink-faint">
            {site.location} · Remote · {site.availability}
          </p>
        </div>

        <form
          action={action}
          className="space-y-5 rounded-3xl border-2 border-rule-strong/55 bg-paper-raised p-6 shadow-[0_18px_46px_rgba(0,0,0,0.22)] sm:p-8"
          noValidate
        >
          <p className="sr-only" aria-hidden>
            <label htmlFor="gotcha">Leave this field empty</label>
            <input
              id="gotcha"
              name="_gotcha"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <FieldLabel htmlFor="name" className="text-sm font-medium text-ink">
                Name
              </FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className="h-11 rounded-xl bg-paper-sunken/70"
              />
            </div>
            <div className="grid gap-2">
              <FieldLabel htmlFor="email" className="text-sm font-medium text-ink">
                Email
              </FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="h-11 rounded-xl bg-paper-sunken/70"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <FieldLabel
              htmlFor="project_description"
              className="text-sm font-medium text-ink"
            >
              Project details
            </FieldLabel>
            <Textarea
              id="project_description"
              name="project_description"
              required
              rows={5}
              placeholder="Tell me what you are building and your timeline"
              className="rounded-xl bg-paper-sunken/70"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Button
              type="submit"
              disabled={pending}
              className="pressable h-11 rounded-xl bg-signal px-6 text-sm font-semibold text-paper hover:bg-signal-deep"
            >
              {pending ? "Sending..." : "Send message"}
            </Button>

            <p role="status" aria-live="polite" className="text-sm">
              {state.status === "success" ? (
                <span className="text-signal">
                  Sent. I&rsquo;ll reply within a couple of days.
                </span>
              ) : null}
              {state.status === "error" ? (
                <span className="text-destructive">{state.message}</span>
              ) : null}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <ScrollReveal className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
      <div id="contact">
        <p className="mb-2 font-mono text-xs font-medium text-signal">Contact</p>
        <Contact />
      </div>
    </ScrollReveal>
  );
}
