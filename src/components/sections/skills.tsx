"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechBadge } from "@/components/ui/tech-badge";
import { TechMarquee } from "@/components/ui/tech-marquee";
import { MediaFrame } from "@/components/ui/media-frame";
import { media } from "@/data/media";
import { skillCategories } from "@/data/skills";
import {
  technologyBrands,
  technologyCategories,
} from "@/data/technologies";

export function Skills() {
  return (
    <section
      id="expertise"
      className="section-shell relative overflow-hidden border-t border-border"
    >
      <div className="container-shell relative">
        <Reveal>
          <div className="grid gap-10 border-b border-border pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <SectionHeading
              eyebrow="Technical Expertise"
              title="A practical technology ecosystem for enterprise frontend delivery."
              description="Recognizable tools I use to build maintainable interfaces, integrate APIs, and ship reliable user experiences — without fabricated proficiency scores."
            />
            <MediaFrame
              image={media.accentTexture}
              className="aspect-[16/10] min-h-[13rem]"
              sizes="(max-width: 1024px) 100vw, 36vw"
              parallax
              overlay="strong"
            />
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <TechMarquee />
        </Reveal>

        <div className="mt-12 grid gap-px border border-border bg-border lg:grid-cols-2">
          {technologyCategories.map((category, index) => {
            const brands = technologyBrands.filter(
              (tech) => tech.category === category.id,
            );

            return (
              <Reveal key={category.id} delay={index * 0.04}>
                <section className="h-full bg-surface p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.16em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-primary-text">
                        {category.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm text-secondary-text">
                        {category.description}
                      </p>
                    </div>
                    <p className="text-xs text-muted-text">{brands.length}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {brands.map((tech) => (
                      <TechBadge key={tech.id} tech={tech} />
                    ))}
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12">
          <div className="border border-border bg-background p-5 sm:p-6">
            <h3 className="text-base font-semibold tracking-[-0.01em] text-primary-text">
              Additional capabilities
            </h3>
            <p className="mt-2 max-w-3xl text-sm text-secondary-text">
              Broader skills from delivery work that complement the logo ecosystem
              above, including forms, localization, and performance practices.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {skillCategories
                .filter((category) =>
                  ["forms-i18n", "performance", "testing", "state-api"].includes(
                    category.id,
                  ),
                )
                .map((category) => (
                  <div key={category.id}>
                    <p className="text-[0.68rem] uppercase tracking-[0.14em] text-muted-text">
                      {category.title}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="border-b border-border pb-2 text-sm text-secondary-text"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
