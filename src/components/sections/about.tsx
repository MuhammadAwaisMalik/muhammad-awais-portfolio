"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe2, Layers3, ShieldCheck, Workflow } from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/data/media";
import { personalInfo } from "@/data/personal-info";
import { easeOutExpo } from "@/lib/motion";

const pillars = [
  {
    icon: Layers3,
    title: "Component systems",
    text: "Reusable architectures for complex product surfaces.",
  },
  {
    icon: Workflow,
    title: "Business workflows",
    text: "Clear UI for payments, operations, and admin journeys.",
  },
  {
    icon: Globe2,
    title: "Localization & RTL",
    text: "Multilingual interfaces with Arabic RTL support.",
  },
  {
    icon: ShieldCheck,
    title: "Auth & access control",
    text: "Protected routes, permissions, and secure frontend flows.",
  },
];

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="section-shell relative border-t border-border">
      <div className="container-shell relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="About"
              title="Frontend engineer for complex business products."
              description="I help teams turn operational requirements into maintainable React and Next.js interfaces that stay clear under real-world complexity."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 space-y-5 border-l border-border pl-5 text-base leading-relaxed text-secondary-text sm:text-lg">
              {personalInfo.introduction.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="mt-10">
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
              <div className="bg-surface p-5">
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-text">
                  Domains
                </p>
                <p className="mt-3 text-sm leading-relaxed text-primary-text">
                  Telecom self-care, digital wallets, device management, and
                  enterprise operations platforms.
                </p>
              </div>
              <div className="bg-surface p-5">
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-text">
                  Strengths
                </p>
                <p className="mt-3 text-sm leading-relaxed text-primary-text">
                  Component systems, API-driven workflows, localization, and
                  performance-minded UI implementation.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-6">
          <Reveal>
            <div className="grid grid-cols-[1.15fr_0.85fr] gap-3">
              <MediaFrame
                image={media.aboutOffice}
                className="aspect-[3/4]"
                sizes="(max-width: 1024px) 55vw, 28vw"
                parallax
                overlay="soft"
              />
              <div className="flex flex-col gap-3">
                <MediaFrame
                  image={media.aboutCoding}
                  className="min-h-[12rem] flex-1"
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  parallax
                  overlay="strong"
                />
                <div className="border border-border bg-surface p-4">
                  <p className="editorial-serif text-lg text-primary-text">
                    Structure first. Clarity always.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.05}>
                  <motion.article
                    className="group h-full bg-surface p-4 transition-colors hover:bg-background"
                    whileHover={reduceMotion ? undefined : { y: -1 }}
                    transition={{ duration: 0.25, ease: easeOutExpo }}
                  >
                    <Icon className="size-4 text-accent" aria-hidden="true" />
                    <h3 className="mt-4 text-sm font-semibold tracking-[-0.01em] text-primary-text">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                      {pillar.text}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
