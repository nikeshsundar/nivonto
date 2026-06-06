"use client";

const logos = [
  "Y Combinator",
  "Stripe",
  "OpenAI",
  "Resend",
  "Tavily",
  "LangGraph",
  "Mem0",
  "Supabase",
  "Vercel",
  "Linear",
];

export default function LogoCloud() {
  return (
    <section className="relative border-y border-line bg-bg py-12">
      <div className="container-x">
        <p className="mb-8 text-center text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
          Built on the best. Trusted by builders shipping fast.
        </p>
      </div>
      <div className="marquee-mask relative overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-12">
          {[...logos, ...logos, ...logos].map((name, i) => (
            <LogoMark key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LogoMark({ name }) {
  return (
    <div className="flex shrink-0 items-center gap-2 text-muted transition-colors duration-300 hover:text-fg">
      <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface/60 font-mono text-[12px] font-semibold">
        {name.charAt(0)}
      </span>
      <span className="text-[15px] font-medium tracking-tight">{name}</span>
    </div>
  );
}
