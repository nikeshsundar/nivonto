"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/Nav";

export default function CTA() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/40 px-6 py-20 sm:px-16 sm:py-28">
            <div className="absolute inset-0 grid-bg opacity-40 mask-fade-t" />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="mb-5 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Ready when you are
              </span>
              <h2 className="text-display-lg font-semibold tracking-tightest text-balance text-fg">
                Your AI agent.{" "}
                <span className="text-muted">Sixty seconds</span>{" "}
                away.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-[16px] text-muted">
                Describe what you need. We handle everything else. Free to start,
                no credit card, your data stays private.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mx-auto mt-10 flex max-w-lg flex-col items-stretch gap-2 sm:flex-row"
              >
                <input
                  type="text"
                  placeholder="I want a finance advisor..."
                  className="flex-1 rounded-full border border-line bg-bg px-5 py-3 text-[14px] text-fg placeholder:text-dim focus:border-line-hi focus:outline-none"
                />
                <button className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-accent-600">
                  <span>Create my agent</span>
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </form>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-muted">
                <span>Free to start</span>
                <span className="h-1 w-1 rounded-full bg-line-hi" />
                <span>No credit card</span>
                <span className="h-1 w-1 rounded-full bg-line-hi" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
