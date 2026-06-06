"use client";

import { motion } from "framer-motion";

/**
 * Abstract animated background that gives the page its own visual signature.
 * Layered: thin grid + drifting accent blobs (masked, non-distracting) + scan line.
 */
export default function AnimatedBackground({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 grid-bg opacity-60" />

      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_75%)]">
        <motion.div
          className="absolute -left-32 top-1/4 h-[520px] w-[520px] rounded-full bg-accent/30 blur-[120px]"
          animate={{ x: [0, 60, -20, 0], y: [0, -40, 30, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-accent-400/20 blur-[140px]"
          animate={{ x: [0, -40, 30, 0], y: [0, 30, -20, 0], scale: [1, 0.95, 1.08, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-accent-700/30 blur-[120px]"
          animate={{ x: [0, 30, -30, 0], y: [0, -20, 10, 0], scale: [1, 1.05, 0.95, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-hi to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line-hi to-transparent" />

      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-line-hi/40 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-line-hi/40 to-transparent" />

      <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-line/30 sm:block" />
      <div className="absolute left-1/4 top-0 hidden h-full w-px bg-line/20 sm:block" />
      <div className="absolute right-1/4 top-0 hidden h-full w-px bg-line/20 sm:block" />

      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-accent/5 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
