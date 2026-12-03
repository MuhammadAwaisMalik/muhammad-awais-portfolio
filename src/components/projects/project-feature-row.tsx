"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectVisual } from "@/components/projects/project-visual";
import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { BrandIcon } from "@/components/ui/brand-icon";
import { getProjectSupportImage } from "@/lib/project-media";
import { technologyBrands } from "@/data/technologies";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { easeOutExpo } from "@/lib/motion";

interface ProjectFeatureRowProps {
  project: Project;
  index: number;
}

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

export function ProjectFeatureRow({ project, index }: ProjectFeatureRowProps) {
  const reduceMotion = useReducedMotion();
  const reversed = index % 2 === 1;
  const supportImage = getProjectSupportImage(project.slug);

  return (
    <Reveal delay={index * 0.04}>
      <article
        className={cn(
          "grid items-center gap-10 border-b border-border pb-20 lg:grid-cols-2 lg:gap-16 lg:pb-28",
          reversed && "lg:[&>*:first-child]:order-2",
        )}
      >
        <div className="space-y-4">
          <motion.div
            className="overflow-hidden"
            initial={
              reduceMotion
                ? false
                : { clipPath: "inset(8% 8% 8% 8%)", opacity: 0.6 }
            }
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: easeOutExpo }}
          >
            <ProjectVisual
              project={project}
              className="transition-transform duration-500 hover:scale-[1.01]"
            />
          </motion.div>

          <MediaFrame
            image={supportImage}
            className="aspect-[21/9]"
            sizes="(max-width: 1024px) 100vw, 42vw"
            overlay="strong"
            parallax
          />
          <p className="text-xs text-muted-text">
            Supporting Unsplash atmosphere + custom illustrative product mockup.
            Not an enterprise screenshot.
          </p>
        </div>

        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-text">
            Case study {String(index + 1).padStart(2, "0")}
          </p>
          <p className="eyebrow mt-3">{project.category}</p>
          <h3 className="display-title mt-3 text-3xl text-primary-text sm:text-4xl lg:text-[2.75rem]">
            {project.title}
          </h3>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary-text">
            {project.shortDescription}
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

          <ul className="mt-7 space-y-3 border-l border-border pl-4">
            {project.contributions.slice(0, 4).map((item) => (
              <li
                key={item}
                className="text-sm leading-relaxed text-secondary-text"
              >
                {item}
              </li>
            ))}
          </ul>

          <Link
            href={`/projects/${project.slug}`}
            className="group mt-8 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-medium text-accent"
          >
            View Case Study
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
