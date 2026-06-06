"use client";

import { Reveal } from "@/components/ui/Reveal";

const features = [
  {
    eyebrow: "Privacy",
    title: "Your data stays inside your agent",
    body:
      "Bank logins, emails, personal context — encrypted at rest and in transit. We never train on it. Never sell it. Delete your agent and your data is gone.",
    icon: <ShieldIcon />,
  },
  {
    eyebrow: "Memory",
    title: "Cross-agent memory that compounds",
    body:
      "Every agent you create shares persistent context about you. The longer you stay, the smarter every new agent becomes. Switching cost is structural.",
    icon: <BrainIcon />,
  },
  {
    eyebrow: "Integrations",
    title: "200+ tools. Connected automatically.",
    body:
      "Gmail, Calendar, Notion, Slack, Linear, GitHub — wired by Nivonto, not by you. Agents act on the tools you already use.",
    icon: <PlugIcon />,
  },
  {
    eyebrow: "Speed",
    title: "60 seconds, timed, enforced",
    body:
      "We measure the full describe-to-live flow on every deploy. Anything over 60 seconds gets cut. The speed you feel is the speed we hold ourselves to.",
    icon: <BoltIcon />,
  },
  {
    eyebrow: "Architecture",
    title: "Multi-agent, not a chatbot",
    body:
      "Built on LangGraph with full state management. Your agent reasons, plans, and acts autonomously — not a wrapper on a chat completion.",
    icon: <GraphIcon />,
  },
  {
    eyebrow: "Trust",
    title: "Every action is logged and visible",
    body:
      "See what your agent is doing, why, and what data it touched. An activity log that builds trust, not hides it.",
    icon: <EyeIcon />,
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 sm:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl">
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                / What makes it different
              </span>
              <h2 className="text-display-lg font-semibold tracking-tightest text-balance text-fg">
                The construction kit is over.{" "}
                <span className="text-muted">This</span> is the
                finished house.
              </h2>
            </div>
            <p className="text-pretty text-[15px] leading-relaxed text-muted">
              Six things we got right that the rest of the industry treats as
              roadmap. None of them are accidents.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 3) * 0.08}
              className="group relative bg-bg p-8 transition-colors duration-500 hover:bg-surface"
            >
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface/40 text-fg transition-all duration-500 group-hover:border-line-hi group-hover:bg-card-hi">
                {f.icon}
              </div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {f.eyebrow}
              </div>
              <h3 className="text-[20px] font-semibold leading-tight tracking-tightest text-fg">
                {f.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{f.body}</p>

              <div className="absolute right-5 top-5 font-mono text-[10px] text-dim">
                {String(i + 1).padStart(2, "0")}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6l8-3z" strokeLinejoin="round" />
      <path d="M8.5 12l2.5 2.5L15.5 10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function BrainIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 2.8V12a3 3 0 0 0 1.5 2.6V16a3 3 0 0 0 3 3h1V4H9z" strokeLinejoin="round" />
      <path d="M15 4a3 3 0 0 1 3 3v1a3 3 0 0 1 2 2.8V12a3 3 0 0 1-1.5 2.6V16a3 3 0 0 1-3 3h-1V4h1z" strokeLinejoin="round" />
    </svg>
  );
}
function PlugIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 2v4M15 2v4M7 6h10v5a5 5 0 0 1-5 5 5 5 0 0 1-5-5V6z" strokeLinejoin="round" />
      <path d="M12 16v6" strokeLinecap="round" />
    </svg>
  );
}
function BoltIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" strokeLinejoin="round" />
    </svg>
  );
}
function GraphIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M7 6h10M6.5 7.5L10.5 16.5M17.5 7.5L13.5 16.5" strokeLinecap="round" />
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
