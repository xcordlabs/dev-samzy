import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ARCHIVE_ITEMS, PROJECTS } from "@/lib/projects";
import { SITE_CONFIG } from "@/lib/site";
import { ProjectShowcase } from "@/components/project-showcase";
import { EditorialReveal, HairlineRule } from "@/components/reveal";
import { CopyEmailButton } from "@/components/copy-email";

const DISCIPLINES = [
  { index: "01", title: "Full-Stack Web Apps", note: "Next.js, TypeScript, Node.js, PostgreSQL" },
  { index: "02", title: "Mobile Applications", note: "Cross-platform & Play Store releases" },
  { index: "03", title: "API & Systems", note: "Gateways, webhooks, caching & queues" },
  { index: "04", title: "Editorial UI Craft", note: "Design systems, motion & responsiveness" },
];

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        aria-label="Introduction"
        className="editorial-container pt-8 pb-12 md:pt-10 md:pb-14 lg:pt-12 lg:pb-16"
      >
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Composition */}
          <div className="lg:col-span-7">
            <EditorialReveal immediate delay={0.04} y={10}>
              <p className="label-mono text-ink-muted flex items-center gap-3">
                <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
                <span>INDEPENDENT DEVELOPER</span>
              </p>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.1} y={16}>
              <h1 className="mt-5 font-sans text-[clamp(3rem,6.6vw,5.8rem)] font-medium leading-[0.94] tracking-[-0.045em] text-ink md:mt-6">
                I build things for the{" "}
                <span className="font-editorial font-normal tracking-[-0.015em] text-[1.06em]">
                  digital world
                </span>
                <span className="text-accent">.</span>
              </h1>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.18} y={14}>
              <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.65] text-ink-secondary md:mt-6 md:text-[17px]">
                {SITE_CONFIG.description}
              </p>
            </EditorialReveal>

            {/* Primary Actions */}
            <EditorialReveal immediate delay={0.26} y={12}>
              <div className="mt-7 flex flex-wrap items-center gap-4 md:mt-8">
                <a
                  id="hero-cta-work"
                  href="#selected-work"
                  className="group inline-flex h-12 items-center gap-2.5 bg-ink px-6 text-sm font-medium tracking-[-0.01em] text-bg transition-all duration-200 hover:bg-accent"
                >
                  <span>View selected work</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </a>
                <Link
                  id="hero-cta-contact"
                  href="/contact"
                  className="group inline-flex h-12 items-center gap-2.5 border border-border-strong bg-transparent px-6 text-sm font-medium tracking-[-0.01em] text-ink transition-colors duration-200 hover:border-ink hover:bg-surface"
                >
                  <span>Contact me</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </Link>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Editorial Studio Plate — clean, zero overlays */}
          <div className="lg:col-span-5">
            <EditorialReveal immediate delay={0.22} y={18}>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <Image
                  src="/images/hero-workspace.jpg"
                  alt="Minimalist architectural studio workspace desk with a matte aluminum laptop, stoneware espresso cup, and brushed steel pen on travertine concrete."
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-4">
                <span className="label-mono text-ink-muted">
                  FIG. 00 — {SITE_CONFIG.brand} STUDIO
                </span>
                <span className="label-mono text-ink-muted tabular-nums">
                  {SITE_CONFIG.monogram} / 2026
                </span>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* Hero Meta Footer Bar: Location & Subtle Scroll Indicator */}
        <EditorialReveal immediate delay={0.34} y={10}>
          <div className="mt-10 flex flex-col gap-5 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between md:mt-12">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="label-mono text-ink-secondary inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.6} />
                {SITE_CONFIG.location}
              </span>
              <span className="hidden h-3 w-px bg-border sm:inline-block" aria-hidden="true" />
              <span className="label-mono text-ink-muted">
                {SITE_CONFIG.availability}
              </span>
            </div>

            <a
              href="#selected-work"
              className="group inline-flex items-center gap-2.5 label-mono text-ink-secondary transition-colors hover:text-ink"
              aria-label="Scroll to selected work"
            >
              <span>Scroll to explore</span>
              <span className="relative inline-flex h-5 w-px overflow-hidden bg-border-strong">
                <span className="absolute inset-x-0 top-0 h-2.5 bg-ink transition-transform duration-500 ease-out group-hover:translate-y-2.5" />
              </span>
            </a>
          </div>
        </EditorialReveal>
      </section>

      {/* 2. CAPABILITIES INDEX STRIP */}
      <section aria-label="Core Disciplines" className="border-y border-border bg-surface/45">
        <div className="editorial-container py-10 md:py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINES.map((item) => (
              <EditorialReveal key={item.index} delay={Number(item.index) * 0.04} y={12}>
                <div className="flex flex-col gap-2">
                  <span className="label-mono text-ink-muted tabular-nums">{item.index}</span>
                  <h2 className="text-[16px] font-medium tracking-[-0.02em] text-ink">
                    {item.title}
                  </h2>
                  <p className="text-[13px] leading-relaxed text-ink-secondary">{item.note}</p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK SECTION */}
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="editorial-container pt-24 pb-16 md:pt-32 md:pb-24"
      >
        <div className="flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between md:pb-14">
          <EditorialReveal>
            <p className="label-mono text-ink-muted mb-3">Selected Work — 2025 / 2026</p>
            <h2
              id="selected-work-heading"
              className="font-sans text-[clamp(2.35rem,4.8vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink"
            >
              Crafted <span className="font-editorial font-normal">products</span> & systems
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="max-w-[36ch] text-sm leading-relaxed text-ink-secondary md:text-right">
                Production mobile applications, developer infrastructure, and web platforms
                designed for speed, resilience, and everyday utility.
              </p>
              <Link
                href="/work"
                className="editorial-link text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>View complete archive</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </EditorialReveal>
        </div>

        <div>
          {PROJECTS.map((project, idx) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              reversed={idx % 2 === 1}
              priority={idx === 0}
            />
          ))}
        </div>

        <HairlineRule />
      </section>

      {/* 4. ADDITIONAL BUILDS LEDGER */}
      <section
        aria-labelledby="archive-heading"
        className="editorial-container py-12 md:py-20"
      >
        <EditorialReveal>
          <div className="flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-mono text-ink-muted mb-2.5">Beyond the Highlights</p>
              <h2
                id="archive-heading"
                className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.03em] text-ink"
              >
                Other websites, apps &{" "}
                <span className="font-editorial font-normal">experiments</span>
              </h2>
            </div>
            <span className="label-mono text-ink-muted">04 Categories</span>
          </div>
        </EditorialReveal>

        <div className="divide-y divide-border border-y border-border">
          {ARCHIVE_ITEMS.map((item, idx) => (
            <EditorialReveal key={item.index} delay={idx * 0.04} y={10}>
              <div className="group grid grid-cols-1 gap-3 py-6 transition-colors duration-200 hover:bg-surface/40 md:grid-cols-12 md:items-baseline md:gap-6 md:px-3">
                <span className="label-mono text-ink-muted tabular-nums md:col-span-1">
                  {item.index}
                </span>
                <div className="md:col-span-4">
                  <h3 className="text-[17px] font-medium tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
                <span className="label-mono text-ink-secondary md:col-span-3">
                  {item.kind}
                </span>
                <span className="label-mono text-ink-muted md:col-span-3">
                  {item.stack}
                </span>
                <span className="label-mono text-ink-muted tabular-nums md:col-span-1 md:text-right">
                  {item.year}
                </span>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* 5. ABOUT SNAPSHOT */}
      <section
        aria-labelledby="about-heading"
        className="editorial-container py-20 md:py-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface">
                <Image
                  src="/images/about-studio.jpg"
                  alt="Editorial vertical still life of a software architect's workspace with linen notebooks, aluminum mechanical keyboard, and ceramic vase in golden sunlight."
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="label-mono text-ink-muted mt-3">
                PLATE 05 — PRACTICE & METHODOLOGY
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7">
            <EditorialReveal delay={0.08}>
              <p className="label-mono text-ink-muted mb-4">About — {SITE_CONFIG.monogram}</p>
              <h2
                id="about-heading"
                className="font-sans text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.038em] text-ink"
              >
                Partnering with ambitious teams to turn complex ideas into{" "}
                <span className="font-editorial font-normal">enduring software</span>.
              </h2>

              <div className="mt-7 space-y-5 max-w-[58ch] text-[15px] leading-[1.72] text-ink-secondary md:text-[16px]">
                <p>
                  I operate at the intersection of product design, full-stack engineering, and
                  systems reliability. Whether launching a consumer mobile app onto Google Play,
                  architecting a unified API gateway, or crafting a crisp web platform from the
                  ground up, I care deeply about how software feels to use and how cleanly it
                  scales beneath the surface.
                </p>
                <p>
                  Based in Lagos and collaborating globally, I work directly with startup
                  founders, international clients, recruiters, and product partners who value
                  clarity, direct communication, and high execution standards.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-border pt-7 sm:grid-cols-3">
                <div>
                  <p className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink">
                    Web & Mobile
                  </p>
                  <p className="label-mono text-ink-muted mt-1">End-to-End Delivery</p>
                </div>
                <div>
                  <p className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink">
                    APIs & Infra
                  </p>
                  <p className="label-mono text-ink-muted mt-1">Scalable Foundations</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink">
                    Global
                  </p>
                  <p className="label-mono text-ink-muted mt-1">Remote Collaboration</p>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span>More about my approach & stack</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 6. CLOSING CONTACT CTA */}
      <section
        aria-labelledby="contact-cta-heading"
        className="border-t border-border bg-surface/50"
      >
        <div className="editorial-container py-20 md:py-28">
          <EditorialReveal>
            <p className="label-mono text-ink-muted mb-5">Start a Conversation</p>
            <h2
              id="contact-cta-heading"
              className="max-w-4xl font-sans text-[clamp(2.5rem,6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.042em] text-ink"
            >
              Have something worth building? Let&apos;s make it{" "}
              <span className="font-editorial font-normal">exceptional</span>.
            </h2>

            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-t border-border pt-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-sans text-xl font-medium tracking-[-0.025em] text-ink transition-colors hover:text-accent sm:text-2xl"
                >
                  {SITE_CONFIG.email}
                </a>
                <CopyEmailButton />
              </div>

              <Link
                href="/contact"
                id="home-bottom-contact-cta"
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 bg-ink px-7 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent"
              >
                <span>Open project inquiry</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
