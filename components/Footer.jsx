"use client";

import { Logo } from "@/components/Nav";

const columns = [
  {
    title: "Product",
    links: ["Agents", "Pricing", "Changelog", "Roadmap", "Status"],
  },
  {
    title: "Resources",
    links: ["Docs", "Templates", "Use cases", "Security", "Privacy"],
  },
  {
    title: "Company",
    links: ["About", "Team", "Careers", "Press", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-bg pt-20 pb-10">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a href="#" className="flex items-center gap-2 text-fg">
              <Logo />
              <span className="text-[15px] font-semibold tracking-tight">Nivonto</span>
            </a>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">
              Describe it. It&rsquo;s live. The Lovable for AI agents. Privacy-first.
              USA-first.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {["twitter", "github", "linkedin", "discord"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-line-hi hover:text-fg"
                >
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                {c.title}
              </h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[13px] text-muted transition-colors duration-200 hover:text-fg"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span>© 2026 Nivonto Inc.</span>
            <span className="h-1 w-1 rounded-full bg-line-hi" />
            <span>Made in San Francisco, USA</span>
          </div>
          <div className="flex items-center gap-5 font-mono">
            <a href="#" className="hover:text-fg">Terms</a>
            <a href="#" className="hover:text-fg">Privacy</a>
            <a href="#" className="hover:text-fg">DPA</a>
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              All systems normal
            </span>
          </div>
        </div>

        <div className="mt-12 select-none overflow-hidden">
          <div className="text-center font-mono text-[16vw] leading-none text-line sm:text-[14vw]">
            NIVONTO
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }) {
  const props = { width: 13, height: 13, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6 };
  switch (name) {
    case "twitter":
      return (
        <svg {...props}>
          <path d="M22 5.8c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 12 8.6c0 .3 0 .6.1.9C8.7 9.3 5.7 7.7 3.7 5.2c-.4.6-.6 1.4-.6 2.2 0 1.4.7 2.7 1.8 3.4-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.4.1-.7.2-1.1.2-.3 0-.5 0-.8-.1.5 1.7 2.1 2.9 3.9 2.9A8.3 8.3 0 0 1 2 19.1 11.7 11.7 0 0 0 8.3 21c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    case "github":
      return (
        <svg {...props}>
          <path d="M9 19c-4.3 1.4-4.3-2.2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.3 5.4 2.6 5.4 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 1 1 4 0v4M12 13v4" strokeLinecap="round" />
        </svg>
      );
    case "discord":
      return (
        <svg {...props}>
          <path d="M9 11.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zm6 0a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zM7 17l-2 2m12-2l2 2M16 7l1.5-1.5A14 14 0 0 0 12 4a14 14 0 0 0-5.5 1.5L8 7c-1.5 2-2 4-2 7 1.5 1 3 1.5 4.5 1.5L11 14h2l.5 1.5c1.5 0 3-.5 4.5-1.5 0-3-.5-5-2-7z" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
