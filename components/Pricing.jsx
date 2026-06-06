"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/Nav";

const tiers = [
  {
    name: "Free",
    price: 0,
    period: "forever",
    target: "Anyone curious, first-time users",
    cta: "Get started",
    featured: false,
    features: ["1 agent", "50 runs / month", "Basic memory", "Community support"],
  },
  {
    name: "Personal",
    price: 9,
    period: "/month",
    target: "Students, individuals, side hustlers",
    cta: "Start free trial",
    featured: false,
    features: [
      "5 agents",
      "500 runs / month",
      "Full cross-agent memory",
      "Privacy guarantee",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: 29,
    period: "/month",
    target: "Freelancers, creators, solopreneurs",
    cta: "Start free trial",
    featured: true,
    badge: "Most popular",
    features: [
      "Unlimited agents",
      "5,000 runs / month",
      "Priority models (GPT-4o, Claude)",
      "Advanced integrations",
      "Analytics & exports",
      "Priority support",
    ],
  },
  {
    name: "Business",
    price: 79,
    period: "/month",
    target: "Small teams, early-stage startups",
    cta: "Start free trial",
    featured: false,
    features: [
      "Everything in Pro",
      "Team agents",
      "Shared memory across team",
      "API access",
      "Team analytics",
      "Priority support",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28 sm:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            / Pricing
          </span>
          <h2 className="text-display-lg font-semibold tracking-tightest text-balance text-fg">
            No brutal cliffs.{" "}
            <span className="text-muted">Predictable</span> for you
            and for us.
          </h2>
          <p className="mt-5 text-pretty text-[16px] text-muted">
            USD pricing. No credit confusion. No per-task anxiety. Cancel
            anytime, take your data with you.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07} className="h-full">
              <div
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-colors duration-500 ${
                  t.featured
                    ? "border-fg bg-fg text-bg"
                    : "border-line bg-bg text-fg hover:border-line-hi"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[18px] font-semibold tracking-tight">{t.name}</h3>
                  {t.badge && (
                    <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white">
                      {t.badge}
                    </span>
                  )}
                </div>
                <p className={`mt-1.5 text-[12px] ${t.featured ? "text-muted" : "text-muted"}`}>
                  {t.target}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-[14px] font-medium text-muted">$</span>
                  <span className="text-display-md font-semibold tracking-tightest num-tab">
                    {t.price}
                  </span>
                  <span className="ml-1 text-[12px] text-muted">{t.period}</span>
                </div>

                <div className="mt-6">
                  <button
                    className={`group/btn inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                      t.featured
                        ? "bg-accent text-white hover:bg-accent-600"
                        : "bg-fg text-bg hover:bg-accent hover:text-white"
                    }`}
                  >
                    {t.cta}
                    <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </button>
                </div>

                <div className={`my-6 h-px w-full ${t.featured ? "bg-line-hi/30" : "bg-line"}`} />

                <ul className="space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[13px] text-fg">
                      <span
                        className={`mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                          t.featured ? "border-line-hi/30" : "border-line-hi"
                        }`}
                      >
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
                      <span className={t.featured ? "text-bg" : "text-fg"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center text-[12px] text-muted">
          Need more?{" "}
          <a href="#" className="text-fg underline-offset-4 hover:underline">
            Enterprise plans
          </a>{" "}
          with SSO, data residency, and SLAs.
        </Reveal>
      </div>
    </section>
  );
}
