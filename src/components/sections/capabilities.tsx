"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { capabilities, developmentApproach } from "@/data/capabilities";

export function Capabilities() {
  return (
    <section id="capabilities" className="section-shell relative border-t border-border">
      <div className="container-shell relative">
        <Reveal>
          <SectionHeading
            eyebrow="Engineering Capabilities"
            title="Practical strengths shaped by enterprise delivery."
            description="Capabilities developed through building dashboards, portals, wallet experiences, and multilingual product interfaces."
          />
        </Reveal>

        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.id} delay={index * 0.03}>
              <article className="h-full bg-surface p-5 transition-colors hover:bg-background">
                <p className="text-[0.68rem] font-medium tracking-[0.16em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.01em] text-primary-text">
                  {capability.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                  {capability.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <SectionHeading
            eyebrow="Development Approach"
            title="A clear process from requirements to release."
            description="How I approach frontend work when shipping complex business workflows with cross-functional teams."
          />
        </Reveal>

        <ol className="mt-10 grid gap-px border border-border bg-border md:grid-cols-2">
          {developmentApproach.map((step, index) => (
            <Reveal key={step.id} delay={index * 0.04}>
              <li className="flex h-full gap-4 bg-background p-5 transition-colors hover:bg-surface">
                <span className="inline-flex size-9 shrink-0 items-center justify-center border border-border bg-surface text-sm font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-primary-text">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                    {step.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
