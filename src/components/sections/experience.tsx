"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { education, experience } from "@/data/experience";
import { media } from "@/data/media";
import { easeOutExpo } from "@/lib/motion";

export function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="section-shell relative border-t border-border"
    >
      <div className="container-shell relative">
        <Reveal>
          <div className="grid gap-10 border-b border-border pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <SectionHeading
              eyebrow="Professional Experience"
              title="Building frontend systems in real product teams."
              description="A concise look at the roles where I contributed to enterprise React and Next.js applications."
            />
            <div className="grid grid-cols-2 gap-3">
              <MediaFrame
                image={media.experienceCollab}
                className="aspect-[3/4]"
                sizes="(max-width: 1024px) 45vw, 18vw"
                parallax
                overlay="strong"
              />
              <MediaFrame
                image={media.experienceDesk}
                className="mt-8 aspect-[3/4]"
                sizes="(max-width: 1024px) 45vw, 18vw"
                parallax
                overlay="soft"
              />
            </div>
          </div>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[0.6875rem] top-8 w-px bg-border md:left-[calc(15rem+0.6875rem)]"
          />

          {experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <article className="relative grid grid-cols-[1.375rem_1fr] gap-x-4 border-b border-border py-10 md:grid-cols-[15rem_1.375rem_1fr] md:gap-x-8">
                <div className="relative col-start-1 row-start-1 flex justify-center md:col-start-2">
                  <span className="mt-1.5 block h-2.5 w-2.5 shrink-0 rounded-full bg-accent ring-[3px] ring-background" />
                </div>

                <div className="col-start-2 row-start-1 md:col-start-1 md:row-start-1 md:pr-2">
                  <p className="text-sm font-medium leading-snug text-accent">
                    {item.period}
                  </p>
                  <p className="mt-3 text-sm text-muted-text">{item.location}</p>
                </div>

                <motion.div
                  className="col-start-2 row-start-2 mt-6 md:col-start-3 md:row-start-1 md:mt-0"
                  whileHover={reduceMotion ? undefined : { x: 2 }}
                  transition={{ duration: 0.25, ease: easeOutExpo }}
                >
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-primary-text">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm text-secondary-text">{item.company}</p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-secondary-text"
                      >
                        <span className="mt-2 size-1 shrink-0 bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="overflow-hidden border border-border bg-surface">
            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <MediaFrame
                image={media.accentArchitecture}
                className="min-h-[16rem] rounded-none md:min-h-full"
                sizes="(max-width: 768px) 100vw, 40vw"
                overlay="strong"
                showCredit
              />
              <div className="p-6 md:p-8">
                <p className="eyebrow">Education</p>
                {education.map((item) => (
                  <div key={item.id} className="mt-5">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em] text-primary-text">
                      {item.degree}
                    </h3>
                    <p className="mt-2 text-secondary-text">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-sm text-muted-text">{item.status}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
