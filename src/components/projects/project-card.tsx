"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectVisual } from "@/components/projects/project-visual";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface transition-colors hover:border-accent/40"
    >
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="overflow-hidden border-b border-border p-3 sm:p-4">
          <ProjectVisual
            project={project}
            compact
            className="transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                {project.category}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-primary-text">
                {project.title}
              </h3>
            </div>
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-secondary-text transition-colors group-hover:border-accent group-hover:text-accent">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-secondary-text">
            {project.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-secondary-text"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mt-5 text-sm font-medium text-accent">View Case Study</p>
        </div>
      </Link>
    </motion.article>
  );
}
