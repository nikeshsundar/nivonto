"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { label: "Parsing your intent", detail: "domain: finance · persona: warm-expert" },
  { label: "Generating agent code", detail: "langgraph · 3 nodes · 2 tools" },
  { label: "Asking personalisation", detail: "3 questions queued" },
  { label: "Connecting tools", detail: "gmail · calendar · web" },
  { label: "Loading memory", detail: "mem0 graph · 12 prior signals" },
  { label: "Deploying", detail: "edge · vercel · us-east-1" },
];

export default function LiveDemo() {
  const [i, setI] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    if (i >= steps.length) {
      const t = setTimeout(() => setI(0), 2400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setI((v) => v + 1), 700);
    return () => clearTimeout(t);
  }, [i, running]);

  return (
    <section className="relative py-28 sm:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            / The 60-second loop
          </span>
          <h2 className="text-display-lg font-semibold tracking-tightest text-balance text-fg">
            Watch it{" "}
            <span className="text-muted">happen</span>.
          </h2>
          <p className="mt-5 text-pretty text-[16px] text-muted">
            A real build log from a real Nivonto deploy. Six steps, no
            UI to click, no docs to read. Just the agent, going live.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-14 max-w-3xl">
          <div className="rounded-2xl border border-line bg-surface/40 p-2">
            <div className="rounded-xl border border-line bg-bg">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                  <span className="h-2 w-2 rounded-full bg-line-hi" />
                  build.log
                </div>
                <div className="hidden items-center gap-2 font-mono text-[11px] text-muted sm:flex">
                  <span className="num-tab">nivonto deploy --agent=finance</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-muted">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                  </span>
                  Live
                </div>
              </div>

              <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-[1fr_1.2fr]">
                <div className="bg-bg p-5">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-dim">
                    Input
                  </div>
                  <div className="rounded-lg border border-line bg-surface/40 p-3 text-[12px] leading-relaxed text-fg">
                    &ldquo;I want a finance advisor that tracks my spending and tells me where I&rsquo;m
                    losing money every week.&rdquo;
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
                    <div className="rounded border border-line bg-bg px-2 py-1.5">
                      <div className="text-dim">domain</div>
                      <div className="text-fg">finance</div>
                    </div>
                    <div className="rounded border border-line bg-bg px-2 py-1.5">
                      <div className="text-dim">type</div>
                      <div className="text-fg">advisor</div>
                    </div>
                    <div className="rounded border border-line bg-bg px-2 py-1.5">
                      <div className="text-dim">tone</div>
                      <div className="text-fg">warm</div>
                    </div>
                  </div>
                </div>

                <div className="bg-bg p-5 font-mono text-[12px]">
                  <AnimatePresence mode="popLayout">
                    {steps.slice(0, i).map((s, idx) => (
                      <motion.div
                        key={s.label}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-start gap-3 border-l border-line py-1.5 pl-3"
                      >
                        <span className="text-dim num-tab">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center gap-1.5 text-fg">
                            <span className="text-success">✓</span>
                            {s.label}
                          </div>
                          <div className="text-[10px] text-dim">{s.detail}</div>
                        </div>
                        <span className="text-[10px] text-dim num-tab">
                          {((idx + 1) * 380).toString()}ms
                        </span>
                      </motion.div>
                    ))}
                    {i < steps.length && (
                      <motion.div
                        key="running"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-start gap-3 border-l border-accent py-1.5 pl-3"
                      >
                        <span className="text-dim num-tab">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="flex-1 text-fg">
                          {steps[i].label}
                          <span className="cursor-blink" />
                        </div>
                        <span className="text-[10px] text-dim num-tab">···</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {i >= steps.length && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="mt-3 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-[12px] text-success"
                    >
                      <span>●</span>
                      Agent live ·{" "}
                      <span className="num-tab">{(steps.length * 380).toLocaleString()}ms</span>
                      <span className="ml-auto text-[10px] text-dim">finance-advisor.nivonto.app</span>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[12px] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Auto-replaying build log
            </span>
            <button
              onClick={() => {
                setRunning((v) => !v);
                setI(0);
              }}
              className="font-mono text-[11px] text-muted transition-colors hover:text-fg"
            >
              {running ? "pause" : "replay"}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
