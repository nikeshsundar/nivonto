"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import { fadeUp, stagger } from "@/lib/motion";

const placeholders = [
  "I want a finance advisor that tracks my spending...",
  "Build me a research agent for AI startups...",
  "An outreach agent that writes cold emails in my voice...",
  "A daily brief on quantum computing, no jargon...",
];

export default function Hero() {
  const [placeholder, setPlaceholder] = useState(placeholders[0]);
  const [value, setValue] = useState("");

  useEffect(() => {
    setPlaceholder(placeholders[Math.floor(Math.random() * placeholders.length)]);
  }, []);

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 md:pt-36">
      <AnimatedBackground />

      <div className="container-x relative">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl pt-12 text-center sm:pt-20"
        >
          <motion.div variants={fadeUp} className="mb-8 inline-flex">
            <span className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-[12px] font-medium text-muted backdrop-blur transition-colors duration-200 hover:border-line-hi hover:text-fg">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Now in private beta
              <span className="text-dim">·</span>
              <span className="text-fg">YC W26</span>
              <span className="text-dim">·</span>
              <span className="text-fg">v2.0</span>
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-display-xl font-semibold tracking-tightest text-balance text-fg"
          >
            Describe it.
            <br />
            <span className="relative inline-block">
              <span>It&rsquo;s live.</span>
              <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-accent" />
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-7 max-w-xl text-pretty text-[17px] leading-relaxed text-muted"
          >
            Nivonto turns plain English into a working, personalised AI agent in
            under 60 seconds. No code. No setup. No configuration.
          </motion.p>

          <motion.form
            variants={fadeUp}
            onSubmit={(e) => e.preventDefault()}
            className="group relative mx-auto mt-10 flex max-w-2xl items-center gap-1 rounded-xl border border-line bg-surface/80 p-1.5 backdrop-blur transition-colors duration-300 focus-within:border-line-hi"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bg">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1.5L4 9h3.5L6 14.5l5-7H7.5L8 1.5z"
                  fill="#17a34a"
                />
              </svg>
            </div>
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={placeholder}
              className="min-w-0 flex-1 bg-transparent px-2 text-[15px] text-fg placeholder:text-dim focus:outline-none"
            />
            <button
              type="submit"
              className="group/btn inline-flex h-10 items-center gap-1.5 rounded-lg bg-accent px-4 text-[13px] font-medium text-white transition-all duration-200 hover:bg-accent-600"
            >
              <span>Create my agent</span>
              <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </button>
          </motion.form>

          <motion.div
            variants={fadeUp}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-muted"
          >
            <span className="flex items-center gap-1.5">
              <Check /> Free to start
            </span>
            <span className="flex items-center gap-1.5">
              <Check /> No credit card
            </span>
            <span className="flex items-center gap-1.5">
              <Check /> Your data stays private
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="relative mx-auto mt-20 max-w-6xl pb-24 sm:pb-32"
        >
          <GenerationViz />
        </motion.div>
      </div>
    </section>
  );
}

function GenerationViz() {
  return (
    <div className="relative">
      <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-line-hi to-transparent" />
      <div className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-line-hi to-transparent" />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-12">
        <div className="bg-bg p-6 sm:p-8 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Generation pipeline
            </div>
            <div className="font-mono text-[10px] text-dim">live · 6 layers</div>
          </div>

          <FlowDiagram />
        </div>

        <div className="bg-bg p-6 sm:p-8 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Output
            </div>
            <div className="font-mono text-[10px] text-dim">finance-advisor.nivonto</div>
          </div>
          <OutputConsole />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-dim">
        <span className="font-mono">build.log</span>
        <span className="font-mono num-tab">58.4s · 6 layers · 0 errors</span>
      </div>
    </div>
  );
}

function FlowDiagram() {
  const layers = [
    { n: "01", t: "Intent parse", d: "domain · persona · tone" },
    { n: "02", t: "Code gen", d: "langgraph · 3 nodes" },
    { n: "03", t: "Personalise", d: "3 questions · 8s avg" },
    { n: "04", t: "Auto-connect", d: "gmail · cal · web" },
    { n: "05", t: "Memory init", d: "mem0 · 12 signals" },
    { n: "06", t: "Deploy", d: "edge · vercel" },
  ];
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 hidden w-px bg-line sm:block" />
      <div className="space-y-2.5">
        {layers.map((l, i) => (
          <motion.div
            key={l.n}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center gap-3 rounded-lg border border-line bg-surface/40 p-3 pl-0 sm:pl-5"
          >
            <div className="absolute -left-[3px] top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent ring-4 ring-bg sm:block" />
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-bg font-mono text-[10px] text-muted">
              {l.n}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-fg">{l.t}</div>
              <div className="text-[10px] font-mono text-dim">{l.d}</div>
            </div>
            <CheckPulse delay={0.8 + i * 0.1} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CheckPulse({ delay }) {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="shrink-0"
    >
      <circle cx="7" cy="7" r="6.2" stroke="#10b981" strokeOpacity="0.3" />
      <path d="M3.5 7L6 9.5L10.5 4.5" stroke="#10b981" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

function OutputConsole() {
  return (
    <div className="rounded-lg border border-line bg-surface/40 p-4 font-mono text-[12px]">
      <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-dim">
        <span>agent.json</span>
        <span className="num-tab">2.4kb</span>
      </div>
      <pre className="overflow-hidden text-[11.5px] leading-relaxed text-muted">
{`{`}
{`  `}<span className="text-accent-400">&quot;agent_name&quot;</span>: <span className="text-success">&quot;Finance Advisor&quot;</span>,
{`  `}<span className="text-accent-400">&quot;agent_type&quot;</span>: <span className="text-success">&quot;finance&quot;</span>,
{`  `}<span className="text-accent-400">&quot;tagline&quot;</span>: <span className="text-success">&quot;Tracks spending.&quot;</span>,
{`  `}<span className="text-accent-400">&quot;first_message&quot;</span>: {`(`}
{`    `}<span className="text-success">&quot;You have 3 subscriptions&quot;</span>,
{`    `}<span className="text-success">&quot;you haven&rsquo;t used in 60 days.&quot;</span>
{`  `}{`)`},
{`  `}<span className="text-accent-400">&quot;questions&quot;</span>: [{` `}<span className="text-fg">3 items</span> {`}`}
      </pre>
    </div>
  );
}

function ArrowRight({ className = "" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={className}
    >
      <path
        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Check() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <path
        d="M2 6L4.5 8.5L10 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
