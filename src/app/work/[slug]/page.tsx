import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";
import { EditorialReveal, HairlineRule } from "@/components/reveal";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="editorial-container pt-10 pb-24 md:pt-16 md:pb-32">
      {/* Back navigation */}
      <EditorialReveal immediate>
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 label-mono text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            strokeWidth={1.6}
          />
          <span>Back to selected work</span>
        </Link>
      </EditorialReveal>

      {/* Case Study Header */}
      <header className="mt-10 md:mt-14">
        <EditorialReveal immediate delay={0.05}>
          <div className="flex items-center gap-3 text-ink-muted">
            <span className="label-mono tabular-nums">{project.index}</span>
            <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
            <span className="label-mono">{project.category}</span>
            <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
            <span className="label-mono tabular-nums">{project.year}</span>
          </div>

          <h1 className="mt-6 font-sans text-[clamp(2.8rem,6.6vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.044em] text-ink">
            {project.title}
          </h1>

          <p className="font-editorial mt-4 max-w-3xl text-[clamp(1.5rem,2.8vw,2.35rem)] leading-[1.18] text-ink-secondary">
            {project.subtitle}
          </p>
        </EditorialReveal>

        {/* Metadata Ledger */}
        <EditorialReveal immediate delay={0.14}>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border py-7 md:grid-cols-4">
            <div>
              <dt className="label-mono text-ink-muted">Role</dt>
              <dd className="mt-1.5 text-sm text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="label-mono text-ink-muted">Platform</dt>
              <dd className="mt-1.5 text-sm text-ink">{project.platform}</dd>
            </div>
            <div>
              <dt className="label-mono text-ink-muted">Status</dt>
              <dd className="mt-1.5 text-sm text-ink">{project.status}</dd>
            </div>
            <div>
              <dt className="label-mono text-ink-muted">Year</dt>
              <dd className="mt-1.5 text-sm text-ink tabular-nums">{project.year}</dd>
            </div>
          </dl>
        </EditorialReveal>
      </header>

      {/* Primary Editorial Plate — strictly clean, zero overlays */}
      <EditorialReveal immediate delay={0.2} className="mt-12 md:mt-16">
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 1360px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="label-mono text-ink-muted">{project.imageCaption}</span>
          {project.liveHref && project.liveLabel && (
            <a
              href={project.liveHref}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1 label-mono text-ink transition-colors hover:text-accent"
            >
              <span>{project.liveLabel}</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
            </a>
          )}
        </div>
      </EditorialReveal>

      {/* Case Study Narrative */}
      <div className="mt-16 grid grid-cols-1 gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-14 lg:col-span-8">
          <EditorialReveal>
            <h2 className="label-mono text-ink-muted mb-4">01 / Overview</h2>
            <p className="text-[16px] leading-[1.78] text-ink md:text-[18px]">
              {project.overview}
            </p>
          </EditorialReveal>

          <HairlineRule />

          <EditorialReveal>
            <h2 className="label-mono text-ink-muted mb-4">02 / The Challenge</h2>
            <p className="text-[16px] leading-[1.78] text-ink-secondary md:text-[17px]">
              {project.challenge}
            </p>
          </EditorialReveal>

          <HairlineRule />

          <EditorialReveal>
            <h2 className="label-mono text-ink-muted mb-6">
              03 / Architecture & Execution
            </h2>
            <ul className="space-y-5">
              {project.architecture.map((point, index) => (
                <li
                  key={point}
                  className="grid grid-cols-12 gap-4 border-b border-border pb-5 last:border-b-0 last:pb-0"
                >
                  <span className="label-mono text-ink-muted tabular-nums col-span-2 sm:col-span-1 pt-1">
                    0{index + 1}
                  </span>
                  <p className="col-span-10 sm:col-span-11 text-[15px] leading-[1.72] text-ink-secondary md:text-[16px]">
                    {point}
                  </p>
                </li>
              ))}
            </ul>
          </EditorialReveal>
        </div>

        {/* Side Spec Column */}
        <aside className="space-y-12 lg:col-span-4">
          <EditorialReveal delay={0.1}>
            <div className="border-t border-border pt-6">
              <h3 className="label-mono text-ink-muted mb-5">Key Dimensions</h3>
              <dl className="space-y-5">
                {project.highlights.map((item) => (
                  <div key={item.label} className="border-b border-border pb-4 last:border-b-0">
                    <dt className="label-mono text-ink-muted">{item.label}</dt>
                    <dd className="mt-1 font-sans text-lg font-medium tracking-[-0.02em] text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.16}>
            <div className="border-t border-border pt-6">
              <h3 className="label-mono text-ink-muted mb-5">Technical Stack</h3>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-border bg-surface/60 px-3 py-1.5 label-mono text-ink-secondary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.2}>
            <div className="border-t border-border pt-6">
              <h3 className="label-mono text-ink-muted mb-3">Interested in similar work?</h3>
              <p className="text-sm leading-relaxed text-ink-secondary mb-5">
                Available for product builds, technical partnerships, and architecture
                advisory.
              </p>
              <Link
                href="/contact"
                className="group inline-flex h-11 items-center gap-2 bg-ink px-5 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
            </div>
          </EditorialReveal>
        </aside>
      </div>

      {/* Next Project Footer */}
      <nav
        aria-label="Next Project"
        className="mt-24 border-t border-border pt-12 md:mt-32 md:pt-16"
      >
        <p className="label-mono text-ink-muted mb-4">Next Case Study</p>
        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="label-mono text-ink-muted tabular-nums">
              {nextProject.index} / {nextProject.category}
            </span>
            <h2 className="mt-2 font-sans text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink transition-colors group-hover:text-accent">
              {nextProject.title}
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-accent">
            <span>View project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.6}
            />
          </span>
        </Link>
      </nav>
    </article>
  );
}
