"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import type { UnsplashImage } from "@/data/media";
import { unsplashHome } from "@/data/media";
import { cn } from "@/lib/utils";

interface MediaFrameProps {
  image: UnsplashImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
  parallax?: boolean;
  overlay?: "soft" | "strong" | "none";
  rounded?: string;
  showCredit?: boolean;
}

export function MediaFrame({
  image,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  parallax = false,
  overlay = "soft",
  rounded = "rounded-none",
  showCredit = true,
}: MediaFrameProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <figure ref={ref} className={cn("group relative overflow-hidden", rounded, className)}>
      <motion.div
        className="absolute inset-0"
        style={parallax && !reduceMotion ? { y, scale: 1.12 } : { scale: 1.04 }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </motion.div>

      {overlay !== "none" ? (
        <div
          className={cn(
            "pointer-events-none absolute inset-0",
            overlay === "soft" &&
              "bg-gradient-to-t from-background/75 via-background/20 to-transparent dark:from-background/80",
            overlay === "strong" &&
              "bg-gradient-to-br from-background/85 via-background/45 to-accent/20",
          )}
        />
      ) : null}

      {showCredit ? (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 p-3 text-[0.65rem] leading-relaxed text-white/80">
          Photo by{" "}
          <a
            href={image.photographerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/30 underline-offset-2 hover:decoration-white"
          >
            {image.photographer}
          </a>{" "}
          on{" "}
          <a
            href={unsplashHome}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/30 underline-offset-2 hover:decoration-white"
          >
            Unsplash
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}
