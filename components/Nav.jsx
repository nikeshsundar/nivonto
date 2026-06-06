"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#agents", label: "Agents" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
          scrolled ? "pt-3" : "pt-5"
        }`}
      >
        <div className="container-x">
          <div
            className={`flex h-12 items-center justify-between rounded-full border px-2 pl-4 transition-all duration-500 ease-out-expo ${
              scrolled
                ? "border-line bg-bg/80 backdrop-blur-xl"
                : "border-transparent bg-transparent"
            }`}
          >
            <a href="#" className="flex items-center gap-2 text-fg">
              <Logo />
              <span className="text-[15px] font-semibold tracking-tight">Nivonto</span>
              <span className="ml-1 hidden rounded-full border border-line px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted sm:inline-block">
                v2
              </span>
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-[13px] text-muted transition-colors duration-200 hover:text-fg"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#"
                className="hidden text-[13px] text-muted transition-colors duration-200 hover:text-fg md:inline-block"
              >
                Sign in
              </a>
              <button className="hidden h-9 items-center gap-1.5 rounded-full bg-fg px-4 text-[13px] font-medium text-bg transition-all duration-200 hover:bg-accent hover:text-white md:inline-flex">
                <span>Get started</span>
                <ArrowRight />
              </button>
              <button
                onClick={() => setOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line md:hidden"
                aria-label="Toggle menu"
              >
                <span className="relative block h-3 w-4">
                  <span
                    className={`absolute left-0 top-0 h-px w-4 bg-fg transition-transform duration-300 ${
                      open ? "translate-y-1.5 rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-1.5 h-px w-4 bg-fg transition-opacity duration-300 ${
                      open ? "opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-3 h-px w-4 bg-fg transition-transform duration-300 ${
                      open ? "-translate-y-1.5 -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-20 z-40 px-6 md:hidden"
          >
            <div className="rounded-2xl border border-line bg-bg p-4">
              <div className="flex flex-col">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-[15px] text-muted hover:bg-surface"
                  >
                    {l.label}
                  </a>
                ))}
                <div className="mt-2 flex items-center gap-2 border-t border-line pt-3">
                  <button className="flex-1 rounded-full border border-line px-4 py-2.5 text-[13px] text-muted">
                    Sign in
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-[13px] font-medium text-white">
                    Get started
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Logo({ className = "" }) {
  return (
    <span className={`relative inline-flex h-7 w-7 items-center justify-center ${className}`}>
      <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7">
        <rect x="0.5" y="0.5" width="27" height="27" rx="7.5" stroke="currentColor" strokeOpacity="0.2" />
        <path
          d="M16.5 6L9 15.5H14L11.5 22L19 12.5H14L16.5 6Z"
          fill="#17a34a"
        />
      </svg>
    </span>
  );
}

export function ArrowRight({ className = "" }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      className={className}
    >
      <path
        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
