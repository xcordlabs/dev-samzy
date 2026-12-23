"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { EditorialReveal } from "./reveal";

interface ProjectShowcaseProps {
  project: Project;
  reversed?: boolean;
  priority?: boolean;
}

export function ProjectShowcase({
  project,
  reversed = false,
  priority = false,
}: ProjectShowcaseProps) {
  return (
    <EditorialReveal className="border-t border-border py-12 md:py-20">
      <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Image plate — strictly clean, zero overlays */}
        <div
          className={`lg:col-span-7 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <Link
            href={`/work/${project.slug}`}
            className="group block focus-visible:outline-offset-4"
            aria-label={`View case study for ${project.title}`}
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority={priority}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.028]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="label-mono text-ink-muted truncate">
                {project.imageCaption}
              </span>
              <span className="label-mono text-ink-muted shrink-0 tabular-nums">
                {project.year}
              </span>
            </div>
          </Link>
        </div>

        {/* Editorial description column */}
        <div
          className={`flex flex-col justify-between lg:col-span-5 ${
            reversed ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
          }`}
        >
          <div>
            <div className="flex items-center gap-3 text-ink-muted">
              <span className="label-mono tabular-nums">{project.index}</span>
              <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
              <span className="label-mono">{project.category}</span>
            </div>

            <Link
              href={`/work/${project.slug}`}
              className="group mt-5 block"
            >
              <h3 className="font-sans text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.04] tracking-[-0.035em] text-ink transition-colors duration-200 group-hover:text-accent">
                {project.title}
              </h3>
            </Link>

            <p className="font-editorial mt-3 text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.2] text-ink-secondary">
              {project.subtitle}
            </p>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.68] text-ink-secondary">
              {project.summary}
            </p>
          </div>

          <div className="mt-8 border-t border-border pt-5">
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-6">
              {project.stack.slice(0, 4).map((tech) => (
                <span key={tech} className="label-mono text-ink-muted">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="label-mono text-ink-secondary min-w-0">
                {project.status}
              </span>
              <Link
                href={`/work/${project.slug}`}
                className="group inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>Read case study</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </EditorialReveal>
  );
}
