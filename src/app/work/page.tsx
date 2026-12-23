import type { Metadata } from "next";
import { ARCHIVE_ITEMS } from "@/lib/projects";
import { SITE_CONFIG } from "@/lib/site";
import { WorkDirectory } from "@/components/work-directory";
import { EditorialReveal, HairlineRule } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected mobile applications, API infrastructure, and web platforms engineered by ${SITE_CONFIG.name}.`,
};

export default function WorkPage() {
  return (
    <div className="editorial-container pt-12 pb-24 md:pt-20 md:pb-32">
      <EditorialReveal immediate>
        <p className="label-mono text-ink-muted mb-4">Selected Archive — 2024 / 2026</p>
        <h1 className="max-w-4xl font-sans text-[clamp(2.6rem,5.8vw,5rem)] font-medium leading-[0.98] tracking-[-0.042em] text-ink">
          Engineering built to{" "}
          <span className="font-editorial font-normal">ship & endure</span>.
        </h1>
        <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.68] text-ink-secondary md:text-[17px]">
          A curated index of consumer mobile apps, developer API gateways, streaming
          platforms, and identity infrastructure—each designed and engineered with
          restraint, speed, and long-term maintainability.
        </p>
      </EditorialReveal>

      <div className="mt-14 md:mt-20">
        <WorkDirectory />
      </div>

      <HairlineRule className="mt-2" />

      {/* Additional builds index */}
      <section className="pt-20 md:pt-24" aria-labelledby="more-work-heading">
        <EditorialReveal>
          <p className="label-mono text-ink-muted mb-2.5">Additional Commissions & Builds</p>
          <h2
            id="more-work-heading"
            className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.03em] text-ink"
          >
            Other websites, apps &{" "}
            <span className="font-editorial font-normal">tools</span>
          </h2>
        </EditorialReveal>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {ARCHIVE_ITEMS.map((item) => (
            <div
              key={item.index}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="label-mono text-ink-muted tabular-nums md:col-span-1">
                {item.index}
              </span>
              <div className="md:col-span-4">
                <h3 className="text-[17px] font-medium tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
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
          ))}
        </div>
      </section>
    </div>
  );
}
