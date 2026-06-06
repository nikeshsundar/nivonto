"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const faqs = [
  {
    q: "How is this different from Relevance AI or Lindy?",
    a:
      "Relevance AI and Lindy give you a construction kit — a draft agent and a long setup. Nivonto ships a working, personalised agent in under 60 seconds. The construction kit is for ops teams. Nivonto is for the 160M US knowledge workers who want to use agents, not build them.",
  },
  {
    q: "What does the 60 seconds actually include?",
    a:
      "Everything from the moment you press Enter to the moment your agent responds to its first message. Intent parse, code generation, personalisation Q&A, integration wiring, memory load, and deploy. We time the full loop on every build and cut anything over 60.",
  },
  {
    q: "Is my data really private?",
    a:
      "Yes. Your data stays inside your agent's context. Encrypted at rest and in transit. We never train on it. We never sell it. Delete your agent and your data is gone. This is architecture, not just a policy page.",
  },
  {
    q: "Can I switch from a draft to a real agent later?",
    a:
      "There's no draft. You start with a working agent. If you want more agents, you describe them. If you want to swap an integration, you describe that too. The platform is built around the assumption that the user shouldn't be doing setup work.",
  },
  {
    q: "What happens after I hit the runs limit?",
    a:
      "On Free, your agent pauses gracefully. On paid plans, runs are pooled and you'll get a heads-up well before you hit the cap. We never silently charge overage. Upgrades are a single click, not a sales call.",
  },
  {
    q: "Do you have a public roadmap?",
    a:
      "Yes. We're shipping to a public changelog every Friday. The 6-week MVP launches three agent types; the next 6 weeks add teams, marketplace, and a developer SDK for vertical agents.",
  },
  {
    q: "What if I want to build vertical agents on top of Nivonto?",
    a:
      "That's the next product. A developer SDK that lets builders ship their own agents through the Nivonto runtime, with the same 60-second UX and the same memory graph. Waitlist is open.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              / FAQ
            </span>
            <h2 className="text-display-md font-semibold tracking-tightest text-balance text-fg">
              The questions{" "}
              <span className="text-muted">everyone</span> asks
              first.
            </h2>
            <p className="mt-5 text-pretty text-[15px] text-muted">
              If something here doesn&rsquo;t answer it, we&rsquo;re a fast reply away.
              We read every message.
            </p>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-fg transition-colors hover:text-accent"
            >
              Email the founders →
            </a>
          </Reveal>

          <Reveal>
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((f, i) => (
                <FAQItem
                  key={f.q}
                  item={f}
                  open={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ item, open, onClick }) {
  return (
    <div className="group">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-200"
      >
        <span className="text-[16px] font-medium text-fg">{item.q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-fg"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 pr-12 text-[14px] leading-relaxed text-muted">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
