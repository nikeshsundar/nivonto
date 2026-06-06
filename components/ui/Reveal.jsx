"use client";

import { motion } from "framer-motion";
import { inView } from "@/lib/motion";

export default function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ ...inView, show: { ...inView.show, transition: { ...inView.show.transition, delay } } }}
    >
      {children}
    </Component>
  );
}

export { Reveal };
