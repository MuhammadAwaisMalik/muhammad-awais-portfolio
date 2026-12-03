"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ScrollIndicator() {
  const reduceMotion = useReducedMotion();

  return (
    <a
      href="/#about"
      className="group inline-flex items-center gap-3 text-muted-text transition-colors hover:text-accent"
      aria-label="Scroll to about section"
    >
      <span className="text-[0.68rem] font-medium uppercase tracking-[0.2em]">
        Scroll
      </span>
      <span className="relative h-10 w-px overflow-hidden bg-border">
        <motion.span
          className="absolute inset-x-0 top-0 h-4 bg-accent"
          animate={
            reduceMotion
              ? undefined
              : { y: ["-100%", "160%"] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </span>
    </a>
  );
}
