"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { media, unsplashHome } from "@/data/media";
import { easeOutExpo } from "@/lib/motion";

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const image = media.heroWorkspace;

  return (
    <div className="relative mx-auto w-full max-w-[36rem] lg:justify-self-end">
      <motion.div
        className="absolute -left-3 top-8 hidden h-[72%] w-px bg-border lg:block"
        initial={reduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.8, delay: 0.35, ease: easeOutExpo }}
        style={{ originY: 0 }}
      />

      <motion.figure
        className="relative overflow-hidden border border-border bg-surface"
        initial={
          reduceMotion
            ? false
            : { opacity: 0, clipPath: "inset(12% 12% 12% 12%)" }
        }
        animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1, delay: 0.15, ease: easeOutExpo }}
      >
        <div className="relative aspect-[5/6] overflow-hidden sm:aspect-[4/5]">
          <motion.div
            className="absolute inset-0"
            initial={reduceMotion ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.25, ease: easeOutExpo }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 36rem"
              className="object-cover object-[center_35%]"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
        </div>

        <figcaption className="border-t border-border px-4 py-3 text-[0.7rem] text-muted-text">
          Photo by{" "}
          <a
            href={image.photographerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary-text underline decoration-border underline-offset-2 hover:text-accent"
          >
            {image.photographer}
          </a>{" "}
          on{" "}
          <a
            href={unsplashHome}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary-text underline decoration-border underline-offset-2 hover:text-accent"
          >
            Unsplash
          </a>
          . Supporting atmosphere — not a personal portrait.
        </figcaption>
      </motion.figure>
    </div>
  );
}
