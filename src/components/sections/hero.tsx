"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroVisual } from "@/components/sections/hero-visual";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ScrollIndicator } from "@/components/ui/scroll-indicator";
import { TextReveal } from "@/components/ui/text-reveal";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { BrandIcon } from "@/components/ui/brand-icon";
import { siteConfig } from "@/config/site.config";
import { personalInfo } from "@/data/personal-info";
import { easeOutExpo } from "@/lib/motion";
import { siNextdotjs, siReact, siTypescript } from "simple-icons";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[calc(var(--header-height)+1.25rem)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-atmosphere" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="container-shell relative grid flex-1 items-end gap-12 pb-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-16 lg:pb-16">
        <div className="relative z-10 max-w-3xl pb-4">
          <motion.p
            className="eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          >
            Frontend Software Engineer
          </motion.p>

          <TextReveal
            as="h1"
            lines={[...siteConfig.headlineLines]}
            className="display-title mt-6 text-[2.55rem] text-primary-text sm:text-5xl lg:text-[4rem]"
            delay={0.08}
          />

          <motion.p
            className="mt-7 max-w-xl text-base leading-relaxed text-secondary-text sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.6, ease: easeOutExpo }}
          >
            {siteConfig.heroIntro}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-border py-4"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.55, ease: easeOutExpo }}
          >
            <span className="text-sm text-secondary-text">
              {personalInfo.location}
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="text-sm text-muted-text">
              {personalInfo.experienceYears} professional experience
            </span>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.66, duration: 0.55, ease: easeOutExpo }}
          >
            <MagneticButton href="/#projects" size="lg">
              View Projects
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton href="/#contact" variant="outline" size="lg">
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-4"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.76, duration: 0.5, ease: easeOutExpo }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {[
                { icon: siReact, label: "React" },
                { icon: siNextdotjs, label: "Next.js" },
                { icon: siTypescript, label: "TypeScript" },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 border border-border bg-surface px-2.5 py-1.5 text-xs text-secondary-text"
                  title={item.label}
                >
                  <BrandIcon icon={item.icon} className="size-3.5" />
                  {item.label}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center border border-border bg-surface text-secondary-text transition-colors hover:border-accent hover:text-accent"
                aria-label="Chat on WhatsApp"
              >
                <WhatsAppIcon className="size-4" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center border border-border bg-surface text-secondary-text transition-colors hover:border-accent hover:text-accent"
                aria-label="GitHub profile"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center border border-border bg-surface text-secondary-text transition-colors hover:border-accent hover:text-accent"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <HeroVisual />
      </div>

      <div className="container-shell relative z-10 flex justify-start pb-8">
        <ScrollIndicator />
      </div>
    </section>
  );
}
