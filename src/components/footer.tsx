import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { LiveClock } from "./live-clock";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-bg">
      <div className="editorial-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-baseline gap-2.5 text-ink">
              <span className="font-sans text-xl font-semibold tracking-[-0.03em]">
                {SITE_CONFIG.brand}
              </span>
              <span className="font-editorial text-2xl text-ink-muted">
                {SITE_CONFIG.monogram}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Independent full-stack & mobile engineering practice crafting thoughtful
              digital products for founders, teams, and international partners.
            </p>
            <div className="mt-6">
              <LiveClock showLocation />
            </div>
          </div>

          {/* Index links */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="label-mono text-ink-muted mb-4">Index</p>
            <ul className="space-y-2.5">
              {SITE_CONFIG.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="editorial-link text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Presence links */}
          <div className="md:col-span-3">
            <p className="label-mono text-ink-muted mb-4">Connect</p>
            <ul className="space-y-2.5">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      strokeWidth={1.6}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-mono text-ink-muted">
            © 2026 {SITE_CONFIG.brand}. All rights reserved.
          </p>
          <p className="label-mono text-ink-muted">
            Designed & engineered with Next.js · TypeScript · Geist
          </p>
        </div>
      </div>
    </footer>
  );
}
