"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/Nav";

const agents = [
  {
    id: "finance",
    label: "Finance Advisor",
    tagline: "Tracks spending. Hits goals. No spreadsheet.",
    desc:
      "Connects to your financial context, surfaces unused subscriptions, monitors your runway, and answers money questions in plain English.",
    points: ["Spending dashboard with AI insights", "Weekly summaries", "Plain-English money Q&A"],
    visual: <FinanceVisual />,
  },
  {
    id: "research",
    label: "Research Assistant",
    tagline: "The daily brief, before you ask for it.",
    desc:
      "Monitors topics you care about using live web search. Delivers a curated brief with real articles — automatically, every morning.",
    points: ["Live web search via Tavily", "3-card daily brief", "Tracks competitors, industries, papers"],
    visual: <ResearchVisual />,
  },
  {
    id: "outreach",
    label: "Outreach Agent",
    tagline: "Cold emails that don't feel cold.",
    desc:
      "Generates and actually sends personalised cold emails based on your context and goal. Learns your voice over time. Sends via Resend.",
    points: ["Personalised at scale", "Actually sends (via Resend)", "Learns your voice with every use"],
    visual: <OutreachVisual />,
  },
];

export default function AgentTypes() {
  const [active, setActive] = useState(0);
  const a = agents[active];

  return (
    <section id="agents" className="relative py-28 sm:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            / Three agents. Shipped.
          </span>
          <h2 className="text-display-lg font-semibold tracking-tightest text-balance text-fg">
            One platform.{" "}
            <span className="text-muted">Three</span> agents that
            actually do things.
          </h2>
          <p className="mt-5 text-pretty text-[16px] text-muted">
            We don&rsquo;t ship a construction kit. We ship agents that work, end to end,
            on day one. Pick a category and watch the demo.
          </p>
        </Reveal>

        <div className="mt-14 flex justify-center">
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-line bg-surface/40 p-1">
            {agents.map((ag, i) => (
              <button
                key={ag.id}
                onClick={() => setActive(i)}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                  i === active ? "text-bg" : "text-muted hover:text-fg"
                }`}
              >
                {i === active && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="relative z-10">{ag.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1fr_1.1fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-bg p-8 sm:p-12"
            >
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {a.id} agent
              </div>
              <h3 className="mt-4 text-display-md font-semibold tracking-tightest text-fg text-balance">
                {a.tagline}
              </h3>
              <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted">
                {a.desc}
              </p>
              <ul className="mt-6 space-y-2.5">
                {a.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-[14px] text-fg">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full border border-line-hi text-success">
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2 6L4.5 8.5L10 3"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                <a
                  href="#"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-transparent px-4 py-2 text-[13px] font-medium text-fg transition-colors duration-200 hover:bg-surface"
                >
                  Try the {a.label} demo
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-[13px] text-muted transition-colors duration-200 hover:text-fg"
                >
                  Read the docs
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${a.id}-viz`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="bg-bg p-8 sm:p-10"
            >
              {a.visual}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function FinanceVisual() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-line bg-surface/40 p-4">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-medium text-fg">Spending this month</span>
          <span className="font-mono text-[10px] text-dim">Mar 2026</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["Food", 92, "$1,287"],
            ["Rent", 70, "$1,400"],
            ["Transp.", 38, "$538"],
            ["Subs", 22, "$214"],
          ].map(([k, v, m], i) => (
            <div key={k} className="rounded-lg border border-line bg-bg p-2.5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-dim">{k}</div>
              <div className="mt-1 text-[18px] font-semibold num-tab text-fg">{m}</div>
              <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-line">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${v}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-accent"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {[
          ["3 unused subs", "$48.20/mo recoverable", "warning"],
          ["Over food budget", "$142 vs plan", "danger"],
          ["Goal on track", "$500/mo saved", "success"],
        ].map(([t, d, c]) => (
          <div key={t} className="rounded-lg border border-line bg-surface/40 p-2.5">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-fg">
              <span className={`h-1.5 w-1.5 rounded-full bg-${c}`} />
              {t}
            </div>
            <div className="mt-0.5 text-[10px] text-muted">{d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResearchVisual() {
  return (
    <div className="space-y-2">
      {[
        {
          t: "Anthropic launches Claude 4 with persistent memory",
          s: "The new model remembers context across sessions — a direct shot at OpenAI's ChatGPT memory.",
          time: "12m ago",
          src: "techcrunch.com",
        },
        {
          t: "Y Combinator W26 batch is 38% AI infrastructure",
          s: "Agent platforms dominate the cohort. Investors cite 'Lovable moment' for vertical AI tools.",
          time: "1h ago",
          src: "ycombinator.com",
        },
        {
          t: "Tavily raises $25M for AI search infrastructure",
          s: "Real-time web data for agents is now venture-scale. The 'agent stack' is consolidating.",
          time: "3h ago",
          src: "bloomberg.com",
        },
      ].map((a, i) => (
        <motion.a
          key={a.t}
          href="#"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
          className="block rounded-xl border border-line bg-surface/40 p-3 transition-colors duration-200 hover:bg-card-hi"
        >
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-dim">
            <span>{a.src}</span>
            <span>{a.time}</span>
          </div>
          <div className="mt-1.5 text-[14px] font-medium leading-snug text-fg">
            {a.t}
          </div>
          <div className="mt-1 line-clamp-2 text-[12px] text-muted">{a.s}</div>
        </motion.a>
      ))}
    </div>
  );
}

function OutreachVisual() {
  return (
    <div className="rounded-xl border border-line bg-surface/40 p-4">
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        <div className="rounded-md border border-line bg-bg px-3 py-2">
          <div className="font-mono text-[9px] uppercase tracking-wider text-dim">To</div>
          <div className="text-fg">Sarah Chen, Stripe</div>
        </div>
        <div className="rounded-md border border-line bg-bg px-3 py-2">
          <div className="font-mono text-[9px] uppercase tracking-wider text-dim">Goal</div>
          <div className="text-fg">Partnership on agent infra</div>
        </div>
      </div>
      <div className="mt-3 rounded-md border border-line bg-bg p-3">
        <div className="text-[10px] font-mono uppercase tracking-wider text-dim">Subject</div>
        <div className="mt-0.5 text-[13px] font-medium text-fg">
          Quick idea for Stripe&rsquo;s agent checkout flow
        </div>
        <div className="mt-3 border-t border-line pt-3 text-[12px] leading-relaxed text-fg">
          <p>Hi Sarah,</p>
          <p className="mt-2">
            Saw Stripe&rsquo;s push into agentic commerce. We&rsquo;re building Nivonto — agents
            that ship themselves in 60 seconds. We think there&rsquo;s a clean fit with your
            embedded checkout for AI agents.
          </p>
          <p className="mt-2">
            Worth 15 minutes this week?
          </p>
          <p className="mt-2 text-muted">— N</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line bg-bg px-3 py-1.5 text-[11px] font-medium text-fg transition-colors duration-200 hover:bg-surface">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <rect x="4" y="2" width="7" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
            <path d="M2 4v6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Copy
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-[11px] font-medium text-white transition-colors duration-200 hover:bg-accent-600">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M2 6L10 2L7 10L5 7L2 6Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          Send via Resend
        </button>
      </div>
    </div>
  );
}
