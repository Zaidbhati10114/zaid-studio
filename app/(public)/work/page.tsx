"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

/* ───────────────────────── DATA ───────────────────────── */

const clientStory = {
  name: "Ashabi Clinic",
  where: "Healthcare · Sangli, Maharashtra",
  href: "https://ashabiclinic.com",
  caseStudyHref: "/work/ashabi-clinic", // change to your real case-study route
  before:
    "About 30 patients a day, all walk-ins, with no way to book ahead and no website.",
  did: "I built the clinic's website, online booking, an admin page for the doctor, automatic email confirmations, and its Google Maps profile. I still maintain it.",
  beforeList: [
    "Walk-ins only, first come first served",
    "Cancelling meant calling the clinic",
    "Doctor started the day not knowing who was coming",
    "Not on Google Maps",
  ],
  afterList: [
    "Book online at any hour",
    "Cancel from the confirmation email",
    "Doctor sees the full day every morning",
    "Found on Google Maps",
  ],
  stats: [
    { value: "30+", label: "patients a day" },
    { value: "0", label: "calls needed to cancel" },
  ],
};

const products = [
  {
    name: "Creatify",
    year: "2024",
    what: "A Canva-style design tool that runs in the browser, with user accounts, team sharing and paid plans.",
    proves:
      "Useful if you need an online store, a membership site or anything with logins and payments.",
    built: "React · Node.js · Stripe",
    href: "https://creatify-five.vercel.app",
  },
  {
    name: "Price-Pair",
    year: "2024",
    what: "A website that compares prices across stores and emails you when a deal appears.",
    proves:
      "Useful if your site needs live-updating information or automatic emails to customers.",
    built: "Next.js · Clerk · MongoDB",
    href: "https://price-pair.vercel.app",
  },
  {
    name: "AI JSON Generator",
    year: "2026",
    what: "A free tool where developers get sample data instantly, with no signup.",
    proves:
      "Shows I can ship fast, simple tools that people actually use, including AI features.",
    built: "Next.js · Gemini API",
    href: "https://json-generator-mu.vercel.app",
  },
  {
    name: "Twitter Craft",
    year: "2024",
    what: "Type a few words and get a ready-to-use Twitter bio in seconds.",
    proves:
      "Shows I can add AI features to a website in a way that feels instant.",
    built: "Next.js · Gemini API",
    href: "https://twitter-craft.vercel.app",
  },
];

/* ───────────────────────── PAGE ───────────────────────── */

export default function WorkPage() {
  return (
    <div className="flex flex-col">
      {/* HEADER */}
      <section className="relative overflow-hidden px-6 pb-14 pt-28">
        <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/8 blur-[80px]" />
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Websites that bring in customers and save you time
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Here&apos;s a real client project, what was broken before, and
              what changed for the owner. My own products are below.
            </p>
          </motion.div>
        </div>
      </section>

      <Separator className="opacity-30" />

      {/* CLIENT STORY */}
      <section className="mx-auto w-full max-w-6xl px-6 py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-emerald-500/25 bg-card/30"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/40 px-6 py-4 sm:px-8">
            <div>
              <h2 className="text-xl font-semibold">{clientStory.name}</h2>
              <p className="text-sm text-muted-foreground">
                {clientStory.where}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/8 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Real client, live and maintained
            </span>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
            {/* Left: the story */}
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-sm font-semibold">The problem</h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {clientStory.before}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold">What I did</h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {clientStory.did}
                </p>
              </div>

              {/* TODO: add the doctor's quote here when you have it */}

              <div className="flex flex-col gap-2 sm:flex-row">
                <a
                  href={clientStory.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border/60 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary/50"
                >
                  Visit the live site
                  <ArrowUpRight className="size-3.5" />
                </a>
                <Link
                  href={clientStory.caseStudyHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-4 py-2.5 text-sm font-medium text-emerald-600 transition-colors hover:bg-emerald-500/12 dark:text-emerald-400"
                >
                  Full case study
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Right: numbers + before/after */}
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                {clientStory.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-border/50 bg-secondary/30 p-4"
                  >
                    <div className="text-2xl font-semibold">{s.value}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-xl border border-border/50">
                <div className="border-b border-border/40 bg-secondary/30 px-4 py-3">
                  <p className="mb-2 text-xs font-semibold text-muted-foreground">
                    Before
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {clientStory.beforeList.map((t) => (
                      <li
                        key={t}
                        className="flex items-start gap-2 text-xs text-muted-foreground"
                      >
                        <span className="mt-0.5 shrink-0 text-red-400">✕</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-500/5 px-4 py-3">
                  <p className="mb-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    After
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {clientStory.afterList.map((t) => (
                      <li
                        key={t}
                        className="flex items-start gap-2 text-xs text-muted-foreground"
                      >
                        <Check className="mt-0.5 size-3 shrink-0 text-emerald-500" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border/40 bg-blue-500/4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-sm text-muted-foreground">
              Run a clinic, salon, classes or any appointment-based business?
              The same system can work for you.
            </p>
            <Link
              href="/get-quote?service=webapp"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Get a free quote
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </motion.div>
      </section>

      <Separator className="opacity-30" />

      {/* OWN PRODUCTS */}
      <section className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            Products I built on my own
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            I build my own tools to keep learning. Each one shows a skill that
            can go into your website.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {products.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex flex-col gap-3 rounded-2xl border border-border/50 bg-card/20 p-6 transition-colors hover:border-border"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold transition-colors group-hover:text-blue-400">
                  {p.name}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-xs">{p.year}</span>
                  <ArrowUpRight className="size-3.5 transition-colors group-hover:text-blue-400" />
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {p.what}
              </p>

              <p
                className={cn(
                  "rounded-lg border border-border/40 bg-secondary/30 px-3 py-2",
                  "text-xs leading-relaxed text-muted-foreground",
                )}
              >
                {p.proves}
              </p>

              <p className="mt-auto pt-1 text-[11px] text-muted-foreground/70">
                Built with {p.built}
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <div className="mx-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-blue-500/15 bg-blue-500/4 px-8 py-14 text-center"
        >
          <div className="pointer-events-none absolute -top-12 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[60px]" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Want a website like this for your business?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell me about your business and get a price estimate in 30 seconds.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/get-quote"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Get a free quote <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-border/60 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary/50"
            >
              About me
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
