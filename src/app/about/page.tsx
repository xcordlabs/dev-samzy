import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { EditorialReveal, HairlineRule } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About",
  description: `Engineering philosophy, capabilities, and technical approach of ${SITE_CONFIG.name}.`,
};

const PRINCIPLES = [
  {
    index: "01",
    title: "Utility before ornament",
    body: "Every interface element, API endpoint, and abstraction should justify its existence. Calm, legible software outperforms noisy feature-stuffing every time.",
  },
  {
    index: "02",
    title: "End-to-end ownership",
    body: "From database schema and API contracts to responsive motion choreography and Play Store deployment, I think across the entire product boundary.",
  },
  {
    index: "03",
    title: "Engineered for real networks",
    body: "Building from Lagos for a global audience sharpens an instinct for performance, resilient error handling, and lean payloads that feel fast anywhere.",
  },
  {
    index: "04",
    title: "Direct, founder-level communication",
    body: "Clear trade-offs, crisp milestones, and honest technical judgment—whether partnering with early founders, product teams, or international clients.",
  },
];

const STACK_GROUPS = [
  {
    title: "Frontend & Interface",
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Motion (Framer Motion)",
      "Accessibility & Responsive Systems",
    ],
  },
  {
    title: "Mobile & Distribution",
    items: [
      "React Native / Expo",
      "Android Production Releases",
      "Google Play Console",
      "Offline-First State",
      "Push Notifications",
      "Media Compression Pipelines",
    ],
  },
  {
    title: "Backend & Infrastructure",
    items: [
      "Node.js & REST APIs",
      "PostgreSQL & Redis",
      "API Gateways & Proxies",
      "Webhooks & Queues",
      "Auth & Session Security",
      "Docker & Edge Deployment",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="editorial-container pt-12 pb-24 md:pt-20 md:pb-32">
      {/* Editorial Opening */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <EditorialReveal immediate>
            <p className="label-mono text-ink-muted mb-4">
              About — {SITE_CONFIG.brand} ({SITE_CONFIG.monogram})
            </p>
            <h1 className="font-sans text-[clamp(2.5rem,5.4vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.042em] text-ink">
              Independent craft with{" "}
              <span className="font-editorial font-normal">systems rigor</span>.
            </h1>

            <div className="mt-8 space-y-5 max-w-[58ch] text-[16px] leading-[1.74] text-ink-secondary md:text-[17px]">
              <p className="text-ink">
                {SITE_CONFIG.description}
              </p>
              <p>
                Over the years I&apos;ve built and shipped products spanning consumer social
                networking on Google Play (Flitters), unified AI &amp; media API infrastructure
                (XCORD API Gateway), editorial streaming (Aniqora), and automated OTP
                verification workflows (Ping Virtual)—alongside custom websites, mobile apps,
                and backend tooling.
              </p>
              <p>
                I prefer working closely with founders, technical leaders, and international
                teams who care about the details that separate dependable, memorable software
                from forgettable templates.
              </p>
            </div>
          </EditorialReveal>
        </div>

        <div className="lg:col-span-5">
          <EditorialReveal immediate delay={0.14}>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface">
              <Image
                src="/images/about-studio.jpg"
                alt="Editorial studio desk detail featuring linen notebooks, mechanical keyboard, and ceramic vase bathed in afternoon sunlight."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="label-mono text-ink-muted">STUDIO DESK — LAGOS, NG</span>
              <span className="label-mono text-ink-muted tabular-nums">UTC +1</span>
            </div>
          </EditorialReveal>
        </div>
      </div>

      <HairlineRule className="my-20 md:my-24" />

      {/* Working Principles */}
      <section aria-labelledby="principles-heading">
        <EditorialReveal>
          <p className="label-mono text-ink-muted mb-3">Working Philosophy</p>
          <h2
            id="principles-heading"
            className="font-sans text-[clamp(2rem,3.8vw,3.1rem)] font-medium tracking-[-0.036em] text-ink"
          >
            How I approach <span className="font-editorial font-normal">every build</span>
          </h2>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          {PRINCIPLES.map((item, idx) => (
            <EditorialReveal key={item.index} delay={idx * 0.05} className="border-t border-border pt-6">
              <span className="label-mono text-ink-muted tabular-nums">{item.index}</span>
              <h3 className="mt-3 font-sans text-xl font-medium tracking-[-0.025em] text-ink">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.7] text-ink-secondary">
                {item.body}
              </p>
            </EditorialReveal>
          ))}
        </div>
      </section>

      <HairlineRule className="my-20 md:my-24" />

      {/* Technical Stack */}
      <section aria-labelledby="stack-heading">
        <EditorialReveal>
          <p className="label-mono text-ink-muted mb-3">Technical Capabilities</p>
          <h2
            id="stack-heading"
            className="font-sans text-[clamp(2rem,3.8vw,3.1rem)] font-medium tracking-[-0.036em] text-ink"
          >
            Tools chosen for{" "}
            <span className="font-editorial font-normal">leverage & clarity</span>
          </h2>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {STACK_GROUPS.map((group, idx) => (
            <EditorialReveal key={group.title} delay={idx * 0.06}>
              <h3 className="label-mono text-ink mb-5 border-b border-border pb-3">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-[15px] text-ink-secondary tracking-[-0.01em]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mt-24 border-t border-border pt-14 md:mt-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label-mono text-ink-muted mb-3">Collaborate</p>
            <h2 className="font-sans text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium tracking-[-0.034em] text-ink">
              Let&apos;s discuss your next{" "}
              <span className="font-editorial font-normal">chapter</span>.
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex h-12 shrink-0 items-center gap-2 bg-ink px-7 text-sm font-medium text-bg transition-colors hover:bg-accent"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </div>
  );
}
