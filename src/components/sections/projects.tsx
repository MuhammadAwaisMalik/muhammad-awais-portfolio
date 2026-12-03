"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectFeatureRow } from "@/components/projects/project-feature-row";
import { ProjectVisual } from "@/components/projects/project-visual";
import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/data/media";
import { getFeaturedProjects, projects } from "@/data/projects";

export function Projects() {
  const featured = getFeaturedProjects();
  const supporting = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-shell relative border-t border-border">
      <div className="container-shell relative">
        <Reveal>
          <div className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <SectionHeading
                eyebrow="Featured Projects"
                title="Enterprise products across telecom and fintech."
                description="Selected frontend work spanning device management, self-care portals, digital wallets, and operational platforms."
              />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-secondary-text">
                Each case study pairs a custom illustrative product mockup with
                supporting Unsplash atmosphere — not confidential enterprise
                screenshots.
              </p>
            </div>
            <MediaFrame
              image={media.accentArchitecture}
              className="aspect-[16/11] min-h-[12rem]"
              sizes="(max-width: 1024px) 100vw, 36vw"
              parallax
              overlay="strong"
            />
          </div>
        </Reveal>

        <div className="mt-16 space-y-24 lg:space-y-32">
          {featured.map((project, index) => (
            <ProjectFeatureRow
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        <Reveal className="mt-24">
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-6">
            <div>
              <p className="eyebrow">Additional Work</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-primary-text sm:text-3xl">
                More product surfaces
              </h3>
            </div>
            <p className="hidden max-w-xs text-right text-sm text-muted-text md:block">
              Messaging, recycling operations, and wallet portals
            </p>
          </div>
        </Reveal>

        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          {supporting.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col bg-surface transition-colors hover:bg-background"
              >
                <div className="overflow-hidden border-b border-border p-3">
                  <ProjectVisual
                    project={project}
                    compact
                    className="transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[0.68rem] uppercase tracking-[0.16em] text-accent">
                    {project.category}
                  </p>
                  <h4 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-primary-text transition-colors group-hover:text-accent">
                    {project.title}
                  </h4>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary-text">
                    {project.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
                    View Case Study
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
