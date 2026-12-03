import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Button } from "@/components/ui/button";
import { MediaFrame } from "@/components/ui/media-frame";
import { projects } from "@/data/projects";
import { technologyBrands } from "@/data/technologies";
import { getProjectSupportImage } from "@/lib/project-media";
import type { Project } from "@/types";

function matchTechBrand(label: string) {
  const normalized = label.toLowerCase();
  return technologyBrands.find((tech) => {
    const name = tech.name.toLowerCase();
    return (
      normalized.includes(name) ||
      normalized.includes(tech.id) ||
      (name === "react" && normalized.includes("react")) ||
      (name === "next.js" && normalized.includes("next")) ||
      (name === "tanstack query" && normalized.includes("tanstack")) ||
      (name === "material ui" && normalized.includes("material"))
    );
  });
}

interface ProjectDetailsProps {
  project: Project;
}

function DetailList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="border border-border bg-surface p-6 sm:p-7">
      <h2 className="text-[0.7rem] uppercase tracking-[0.16em] text-accent">
        {title}
      </h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 border-b border-border pb-3 text-sm leading-relaxed text-secondary-text last:border-b-0 last:pb-0 sm:text-base"
          >
            <span className="mt-2 size-1 shrink-0 bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const related = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);
  const supportImage = getProjectSupportImage(project.slug);

  return (
    <article className="relative overflow-hidden pb-20 pt-[calc(var(--header-height)+2rem)]">
      <div className="container-shell relative">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-secondary-text transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to projects
        </Link>

        <div className="mt-8 grid gap-10 border-b border-border pb-14 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1 className="display-title mt-4 text-4xl text-primary-text sm:text-5xl lg:text-[3.4rem]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary-text sm:text-lg">
              {project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => {
                const brand = matchTechBrand(tech);
                return (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 border border-border bg-surface px-3 py-1.5 text-xs text-secondary-text"
                  >
                    {brand ? (
                      <BrandIcon icon={brand.icon} className="size-3.5" />
                    ) : null}
                    {tech}
                  </span>
                );
              })}
            </div>
            <p className="mt-6 text-xs text-muted-text">
              Visuals are conceptual interface mockups paired with Unsplash
              atmosphere — not confidential enterprise screenshots.
            </p>
          </div>

          <div className="space-y-4">
            <ProjectVisual project={project} />
            <MediaFrame
              image={supportImage}
              className="aspect-[21/9]"
              sizes="(max-width: 1024px) 100vw, 42vw"
              overlay="strong"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <DetailList title="My Contributions" items={project.contributions} />
          <DetailList title="Important Features" items={project.features} />
          <DetailList
            title="Technical Challenges"
            items={project.challenges}
          />
          <DetailList
            title="Architectural Decisions"
            items={project.architecture}
          />
        </div>

        <div className="mt-16 border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-primary-text">
                Interested in similar frontend work?
              </h2>
              <p className="mt-2 text-sm text-secondary-text">
                Let&apos;s talk about React, Next.js, and enterprise product
                interfaces.
              </p>
            </div>
            <Button href="/#contact">
              Get in touch
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex items-end justify-between gap-4 border-b border-border pb-5">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-primary-text">
              More Case Studies
            </h2>
            <p className="hidden text-sm text-muted-text md:block">
              Continue exploring related product work
            </p>
          </div>
          <div className="mt-0 grid gap-px border border-border border-t-0 bg-border md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group flex h-full flex-col bg-background transition-colors hover:bg-surface"
              >
                <div className="border-b border-border p-3">
                  <ProjectVisual project={item} compact />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[0.68rem] uppercase tracking-[0.16em] text-accent">
                    {item.category}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-primary-text group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary-text">
                    {item.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
                    View Case Study
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
