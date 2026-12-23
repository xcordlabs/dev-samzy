import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { EditorialReveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email";
import { LiveClock } from "@/components/live-clock";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a conversation with ${SITE_CONFIG.name} regarding product builds, engineering roles, or technical partnerships.`,
};

export default function ContactPage() {
  return (
    <div className="editorial-container pt-12 pb-24 md:pt-20 md:pb-32">
      <EditorialReveal immediate>
        <p className="label-mono text-ink-muted mb-4">Contact — Direct Line</p>
        <h1 className="max-w-4xl font-sans text-[clamp(2.6rem,5.8vw,5rem)] font-medium leading-[0.98] tracking-[-0.042em] text-ink">
          Let&apos;s build something{" "}
          <span className="font-editorial font-normal">meaningful</span>.
        </h1>
        <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.68] text-ink-secondary md:text-[17px]">
          Open to high-impact product engagements, international freelance partnerships,
          technical founder collaborations, and select full-time engineering roles.
        </p>
      </EditorialReveal>

      <div className="mt-16 grid grid-cols-1 gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-20">
        {/* Form column */}
        <div className="lg:col-span-7">
          <EditorialReveal immediate delay={0.1}>
            <ContactForm />
          </EditorialReveal>
        </div>

        {/* Direct Details column */}
        <aside className="space-y-10 lg:col-span-5">
          <EditorialReveal immediate delay={0.16}>
            <div className="border-t border-border pt-6">
              <p className="label-mono text-ink-muted mb-3">Direct Email</p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-sans text-2xl font-medium tracking-[-0.025em] text-ink transition-colors hover:text-accent break-all"
              >
                {SITE_CONFIG.email}
              </a>
              <div className="mt-3">
                <CopyEmailButton />
              </div>
            </div>
          </EditorialReveal>

          <EditorialReveal immediate delay={0.2}>
            <div className="border-t border-border pt-6">
              <p className="label-mono text-ink-muted mb-3">Location & Timezone</p>
              <p className="flex items-center gap-2 text-[15px] text-ink">
                <MapPin className="h-4 w-4 text-ink-muted" strokeWidth={1.6} />
                {SITE_CONFIG.location}
              </p>
              <div className="mt-2">
                <LiveClock />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Convenient overlap with European, UK, and US East Coast working hours for
                async and live collaboration.
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal immediate delay={0.24}>
            <div className="border-t border-border pt-6">
              <p className="label-mono text-ink-muted mb-4">Elsewhere</p>
              <ul className="divide-y divide-border">
                {SITE_CONFIG.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between py-3 text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      <span>{social.label}</span>
                      <span className="inline-flex items-center gap-1.5 label-mono text-ink-muted group-hover:text-ink">
                        {social.handle}
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </EditorialReveal>

          <EditorialReveal immediate delay={0.28}>
            <div className="border-t border-border pt-6">
              <p className="label-mono text-ink-muted mb-2">Availability</p>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {SITE_CONFIG.availability}
              </p>
            </div>
          </EditorialReveal>
        </aside>
      </div>
    </div>
  );
}
