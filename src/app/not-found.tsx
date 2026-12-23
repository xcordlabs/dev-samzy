import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="editorial-container flex min-h-[68vh] flex-col items-start justify-center py-24">
      <p className="label-mono text-ink-muted mb-4">Error 404</p>
      <h1 className="font-sans text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1] tracking-[-0.04em] text-ink">
        Page not <span className="font-editorial font-normal">found</span>.
      </h1>
      <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-ink-secondary">
        The route you followed does not exist or has been moved. Return to the main
        index to explore selected work.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 border border-border-strong px-5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
        <span>Return home</span>
      </Link>
    </div>
  );
}
