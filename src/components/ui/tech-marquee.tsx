"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BrandIcon } from "@/components/ui/brand-icon";
import { marqueeTechnologies } from "@/data/technologies";

export function TechMarquee() {
  const reduceMotion = useReducedMotion();
  const row = [...marqueeTechnologies, ...marqueeTechnologies];

  return (
    <div className="relative overflow-hidden border border-border bg-surface py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />

      <motion.div
        className="flex w-max gap-3 px-4"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 32, ease: "linear", repeat: Infinity }
        }
      >
        {row.map((tech, index) => (
          <div
            key={`${tech.id}-${index}`}
            className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 text-sm text-secondary-text"
            title={tech.name}
          >
            <BrandIcon icon={tech.icon} className="size-3.5" />
            <span>{tech.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
