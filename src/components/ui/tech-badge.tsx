"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BrandIcon } from "@/components/ui/brand-icon";
import type { TechnologyBrand } from "@/data/technologies";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
  tech: TechnologyBrand;
  className?: string;
  compact?: boolean;
}

export function TechBadge({ tech, className, compact = false }: TechBadgeProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "group relative inline-flex items-center gap-2.5 border border-border bg-surface px-3 py-2.5 transition-colors hover:border-accent/40 hover:bg-background",
        compact && "px-2.5 py-2",
        className,
      )}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
      title={tech.name}
    >
      <span className="inline-flex size-8 items-center justify-center border border-border bg-background">
        <BrandIcon icon={tech.icon} className="size-4" />
      </span>
      {!compact ? (
        <span className="pr-1 text-sm font-medium tracking-[-0.01em] text-primary-text">
          {tech.name}
        </span>
      ) : null}
      <span className="pointer-events-none absolute -top-8 left-1/2 z-20 hidden -translate-x-1/2 whitespace-nowrap border border-border bg-background px-2 py-1 text-[0.68rem] text-secondary-text opacity-0 transition-opacity group-hover:opacity-100 md:block">
        {tech.name}
      </span>
    </motion.div>
  );
}
