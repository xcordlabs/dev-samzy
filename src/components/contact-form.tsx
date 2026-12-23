"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

const INQUIRY_TYPES = [
  "Product Build / MVP",
  "Full-Stack Engineering",
  "Mobile Application",
  "API / Systems Architecture",
  "Partnership / Role",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [scope, setScope] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and a brief note about your project.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please provide a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `[Inquiry] ${scope} — ${name || "New Contact"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nCompany/Role: ${company || "N/A"}\nFocus: ${scope}\n\n${message}`
  )}`;

  if (submitted) {
    return (
      <div className="border-y border-border py-12">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.6} />
          <div>
            <p className="label-mono text-ink-muted mb-2">Inquiry Draft Ready</p>
            <h3 className="font-sans text-2xl font-medium tracking-[-0.03em] text-ink">
              Thank you, {name.trim()}.
            </h3>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.68] text-ink-secondary">
              Your brief has been validated locally. Because this portfolio is running as a
              static-ready frontend, you can send it straight through your email client below or
              reach me directly at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-ink underline underline-offset-4 hover:text-accent"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={mailtoHref}
                className="inline-flex h-11 items-center gap-2 bg-ink px-6 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                <span>Send via email client</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setCompany("");
                  setMessage("");
                }}
                className="text-sm text-ink-secondary underline underline-offset-4 transition-colors hover:text-ink cursor-pointer"
              >
                Write another note
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label-mono text-ink-muted block mb-2.5">
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full border-b border-border-strong bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="label-mono text-ink-muted block mb-2.5">
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full border-b border-border-strong bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-company" className="label-mono text-ink-muted block mb-2.5">
          Company / Organization (Optional)
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Startup, Studio, or Team"
          className="w-full border-b border-border-strong bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none transition-colors"
        />
      </div>

      <div>
        <span className="label-mono text-ink-muted block mb-3.5">Focus Area</span>
        <div className="flex flex-wrap gap-2.5">
          {INQUIRY_TYPES.map((type) => {
            const active = scope === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setScope(type)}
                className={`border px-3.5 py-2 text-xs tracking-[0.01em] transition-colors cursor-pointer ${
                  active
                    ? "border-ink bg-ink text-bg"
                    : "border-border text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="label-mono text-ink-muted block mb-2.5">
          Project Brief *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about what you are building, your timeline, and what success looks like..."
          className="w-full resize-y border-b border-border-strong bg-transparent py-3 text-[15px] leading-relaxed text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none transition-colors"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-accent">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          id="contact-submit-btn"
          type="submit"
          className="group inline-flex h-12 items-center gap-2.5 bg-ink px-7 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent cursor-pointer"
        >
          <span>Prepare & send inquiry</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.6}
          />
        </button>
        <span className="label-mono text-ink-muted">Replies typically within 24–48h</span>
      </div>
    </form>
  );
}
