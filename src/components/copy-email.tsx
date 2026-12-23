"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function CopyEmailButton({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement("textarea");
      el.value = SITE_CONFIG.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button
      id="copy-email-btn"
      type="button"
      onClick={handleCopy}
      className={`group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink cursor-pointer ${className}`}
      aria-label={`Copy ${SITE_CONFIG.email} to clipboard`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
          <span className="text-accent">Copied email</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-105" strokeWidth={1.6} />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
