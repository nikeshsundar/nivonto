"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    n: "01",
    label: "Describe",
    title: "Tell us what you need",
    body:
      "Type a sentence. \"I want a finance advisor that tracks my spending.\" Nivonto's intent parser classifies your domain, goal, and tone — instantly.",
    visual: <DescribeVisual />,
  },
  {
    n: "02",
    label: "Personalise",
    title: "Answer 3 quick questions",
    body:
      "We generate your agent's code, workflow, and integrations in the background, then ask 3–5 sharp questions to tune it to you.",
    visual: <PersonaliseVisual />,
  },
  {
    n: "03",
    label: "Live",
    title: "Your agent is running",
    body:
      "Connected. Memory-loaded. Ready to act. From describe to deployed in under 60 seconds — no settings, no docs, no configuration.",
    visual: <LiveVisual />,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-28 sm:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            / How it works
          </span>
          <h2 className="text-display-lg font-semibold tracking-tightest text-balance text-fg">
            From <span className="text-muted">sentence</span> to{" "}
            <span className="relative inline-block">
              live agent
              <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-accent" />
            </span>
            .
          </h2>
          <p className="mt-5 text-pretty text-[16px] text-muted">
            Three steps. No learning curve. No integration hell. The 6-layer generation
            pipeline runs invisibly in the background.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="bg-bg p-8 md:p-10">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {s.n} — {s.label}
                </span>
                <span className="font-mono text-[11px] text-dim num-tab">
                  {i === 0 ? "~5s" : i === 1 ? "~25s" : "~30s"}
                </span>
              </div>
              <h3 className="text-display-sm font-semibold tracking-tightest text-fg">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                {s.body}
              </p>
              <div className="mt-8">{s.visual}</div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center text-[12px] text-muted">
          Total time from prompt to deployed agent:{" "}
          <span className="font-mono num-tab text-fg">&lt; 60s</span>
        </Reveal>
      </div>
    </section>
  );
}

function DescribeVisual() {
  return (
    <div className="rounded-xl border border-line bg-surface/40 p-3 font-mono text-[11px]">
      <div className="mb-2 flex items-center gap-1.5 text-dim">
        <span className="h-1.5 w-1.5 rounded-full bg-line-hi" />
        <span className="h-1.5 w-1.5 rounded-full bg-line-hi" />
        <span className="h-1.5 w-1.5 rounded-full bg-line-hi" />
        <span className="ml-2 text-muted">prompt</span>
      </div>
      <div className="text-fg">
        <span className="text-accent">&gt;</span> I want a finance advisor that tracks my spending
        <span className="cursor-blink" />
      </div>
      <div className="mt-3 border-t border-line pt-2 text-muted">
        <div>detected: <span className="text-fg">finance</span></div>
        <div>domain: <span className="text-fg">personal</span></div>
        <div>persona: <span className="text-fg">warm-expert</span></div>
      </div>
    </div>
  );
}

function PersonaliseVisual() {
  return (
    <div className="space-y-2">
      {[
        "What's your monthly budget?",
        "Biggest money goal for the next 90 days?",
        "How do you want summaries — daily or weekly?",
      ].map((q, i) => (
        <motion.div
          key={q}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 rounded-lg border border-line bg-surface/40 px-3 py-2"
        >
          <span className="font-mono text-[10px] text-dim">0{i + 1}</span>
          <span className="flex-1 text-[12px] text-fg">{q}</span>
          <span className="font-mono text-[10px] text-dim">/</span>
        </motion.div>
      ))}
    </div>
  );
}

function LiveVisual() {
  return (
    <div className="rounded-xl border border-line bg-surface/40 p-3">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-mono uppercase tracking-wider text-muted">Status</span>
        <span className="flex items-center gap-1.5 text-success">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Deployed
        </span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px]">
        {["Intent", "Code", "Q&A", "Connect", "Memory", "Deploy"].map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.07, duration: 0.4 }}
            className="flex items-center gap-1.5 rounded border border-line bg-bg px-2 py-1"
          >
            <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 6L4.5 8.5L10 3"
                stroke="#10b981"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-fg">{step}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
