"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import { LiveClock } from "./live-clock";
import { EDITORIAL_EASE } from "./reveal";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenPathname((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-border bg-bg/92 backdrop-blur-sm"
            : "border-b border-transparent bg-bg"
        }`}
      >
        <div className="editorial-container flex h-16 items-center justify-between md:h-[72px]">
          {/* Brand Wordmark */}
          <Link
            href="/"
            id="nav-brand"
            className="group inline-flex items-baseline gap-2.5 text-ink"
            aria-label="DEV. SAMZY Home"
          >
            <span className="font-sans text-[15px] font-semibold tracking-[-0.03em] transition-opacity duration-200 group-hover:opacity-75">
              {SITE_CONFIG.brand}
            </span>
            <span className="font-editorial hidden text-[17px] text-ink-muted sm:inline">
              {SITE_CONFIG.monogram}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {SITE_CONFIG.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  id={`nav-link-${item.label.toLowerCase()}`}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1.5 text-[13px] tracking-[-0.01em] transition-colors duration-200 ${
                    active ? "font-medium text-ink" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="absolute right-0 bottom-0 left-0 h-px bg-ink"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block mr-2">
              <LiveClock showLocation />
            </div>
            <ThemeToggle />
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-ink md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height minimal menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-between bg-bg px-6 pt-10 pb-10 md:hidden border-t border-border overflow-y-auto"
          >
            <nav className="flex flex-col divide-y divide-border border-y border-border">
              {SITE_CONFIG.nav.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35, ease: EDITORIAL_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-baseline justify-between py-5 text-3xl tracking-[-0.03em] transition-colors ${
                        active ? "text-ink" : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="label-mono text-ink-muted">0{idx + 1}</span>
                        <span className={active ? "font-editorial text-[38px]" : "font-sans"}>
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-ink-muted" strokeWidth={1.5} />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-10 flex flex-col gap-5">
              <div>
                <p className="label-mono text-ink-muted mb-1.5">Direct Inquiry</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-lg font-medium text-ink tracking-[-0.02em]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <LiveClock showLocation />
                <span className="label-mono text-ink-muted">DS. © 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
