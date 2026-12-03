"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeOutExpo } from "@/lib/motion";

interface TextRevealProps {
  text?: string;
  lines?: string[];
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  mode?: "words" | "lines";
}

export function TextReveal({
  text,
  lines,
  as: Tag = "p",
  className,
  delay = 0,
  mode = "words",
}: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const lineParts =
    lines ??
    (mode === "lines" && text
      ? text.split("\n")
      : null);
  const wordParts =
    !lineParts && text ? text.split(" ") : null;
  const fullText = lines?.join(" ") ?? text ?? "";

  if (reduceMotion) {
    return (
      <Tag className={className}>
        {lineParts
          ? lineParts.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index < lineParts.length - 1 ? " " : ""}
              </span>
            ))
          : fullText}
      </Tag>
    );
  }

  if (lineParts) {
    return (
      <Tag className={cn(className)} aria-label={fullText}>
        <span className="sr-only">{fullText}</span>
        <span aria-hidden="true" className="block">
          {lineParts.map((line, index) => (
            <span
              key={`${line}-${index}`}
              className="block overflow-hidden"
            >
              <motion.span
                className="block"
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: delay + index * 0.1,
                  ease: easeOutExpo,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  return (
    <Tag className={cn("overflow-hidden", className)} aria-label={fullText}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true" className="inline">
        {(wordParts ?? []).map((part, index) => (
          <span
            key={`${part}-${index}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              className="inline-block"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: delay + index * 0.045,
                ease: easeOutExpo,
              }}
            >
              {part}
              {index < (wordParts?.length ?? 0) - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
