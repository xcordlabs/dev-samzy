export type ProjectCategory = "All" | "Mobile" | "Web Platforms" | "Infrastructure";

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  status: string;
  role: string;
  platform: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  stack: string[];
  overview: string;
  challenge: string;
  architecture: string[];
  highlights: {
    label: string;
    value: string;
  }[];
  liveLabel?: string;
  liveHref?: string;
}

export interface ArchiveItem {
  index: string;
  title: string;
  kind: string;
  stack: string;
  year: string;
  description: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "flitters",
    index: "01",
    title: "Flitters",
    subtitle: "A calm, expressive social app shipped to Google Play.",
    category: "Mobile",
    year: "2026",
    status: "Live on Google Play Store",
    role: "Creator & Full-Stack / Mobile Engineer",
    platform: "Android (Play Store) & Web Companion",
    summary:
      "A modern social networking application engineered for fast everyday connection—built from initial architecture and interface design through production backend services and Google Play Store distribution.",
    image: "/images/flitters.jpg",
    imageAlt:
      "Two matte obsidian smartphones displaying the minimalist Flitters social feed interface on a limestone plinth.",
    imageCaption: "PLATE 01 — FLITTERS / MOBILE SOCIAL APPLICATION",
    stack: [
      "TypeScript",
      "React Native / Mobile",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Real-time WebSockets",
      "Cloud Storage",
    ],
    overview:
      "Flitters began with a straightforward ambition: build a social product that feels immediate, uncluttered, and genuinely enjoyable on everyday mobile hardware—without sacrificing engineering rigor behind the scenes. Taking it all the way to the Google Play Store meant handling every layer of the lifecycle: responsive UI composition, media optimization, real-time messaging/feed updates, push notifications, authentication, and store release discipline.",
    challenge:
      "Social apps fail quickly when feeds feel sluggish or media consumes unnecessary bandwidth. Balancing rich visual expression with smooth scroll performance, reliable background synchronization, and strict moderation and session security on varied Android devices was the core engineering challenge.",
    architecture: [
      "Designed a paginated, cache-aware feed pipeline that minimizes over-fetching while keeping newly published posts responsive in real time.",
      "Implemented adaptive media compression and lazy loading so photography and media posts render sharply without penalizing slower mobile networks.",
      "Built resilient authentication, session management, and push-notification orchestration tailored for mobile lifecycle states.",
      "Managed end-to-end Google Play Store readiness including production signing, app bundles, staged testing, and release polish.",
    ],
    highlights: [
      { label: "Distribution", value: "Google Play Store" },
      { label: "Product Scope", value: "End-to-End Build" },
      { label: "Architecture", value: "Real-Time Feed & Media" },
      { label: "Primary Focus", value: "Speed & Clarity" },
    ],
    liveLabel: "Play Store Release",
    liveHref: "https://play.google.com/store",
  },
  {
    slug: "xcord-api-gateway",
    index: "02",
    title: "XCORD API Gateway",
    subtitle: "Unified gateway for free AI models and media downloads.",
    category: "Infrastructure",
    year: "2026",
    status: "Active Developer Platform",
    role: "Systems Architect & Backend Engineer",
    platform: "REST API Gateway & Developer Console",
    summary:
      "A single, predictable API surface that consolidates access to free AI models and multi-platform media downloading endpoints—removing brittle upstream integrations for builders and automated workflows.",
    image: "/images/xcord.jpg",
    imageAlt:
      "Smoked optical glass prism refracting a clean warm beam of light into parallel brushed aluminum channels on dark basalt.",
    imageCaption: "PLATE 02 — XCORD / UNIFIED API ROUTING INFRASTRUCTURE",
    stack: [
      "TypeScript",
      "Node.js",
      "Edge Routing",
      "Redis",
      "REST / OpenAPI",
      "Rate Limiting",
      "Docker",
    ],
    overview:
      "Developers experimenting with AI applications and media pipelines routinely juggle dozens of incompatible APIs, shifting upstream schemas, and inconsistent error handling. XCORD API Gateway solves that friction by placing a clean, versioned, unified gateway in front of free AI models and media download providers—so clients integrate once and ship faster.",
    challenge:
      "Free upstream AI providers and media sources vary wildly in latency, payload formatting, and availability. The gateway needed intelligent normalization, graceful fallbacks, abuse protection, and crisp error contracts without introducing heavy latency overhead.",
    architecture: [
      "Standardized heterogeneous upstream AI model responses and media resolvers into strict, typed JSON envelopes.",
      "Added token-aware caching and per-route rate limiting to protect upstream quotas and maintain steady responsiveness under bursts.",
      "Built resilient timeout, retry, and provider-fallback logic so transient failures degrade gracefully rather than breaking downstream bots or apps.",
      "Kept endpoint semantics deliberately terse and developer-friendly for seamless use across web apps, scripts, and CLI tooling.",
    ],
    highlights: [
      { label: "Interface", value: "Unified REST Contracts" },
      { label: "Capabilities", value: "AI Models & Media DL" },
      { label: "Resilience", value: "Fallbacks & Caching" },
      { label: "Audience", value: "Developers & Indie Teams" },
    ],
  },
  {
    slug: "aniqora",
    index: "03",
    title: "Aniqora",
    subtitle: "Cinematic movie and anime streaming built for calm viewing.",
    category: "Web Platforms",
    year: "2025",
    status: "Production Web Platform",
    role: "Lead Full-Stack Developer & Designer",
    platform: "Responsive Web Application",
    summary:
      "A refined entertainment platform uniting movies and anime inside an editorial, distraction-free viewing interface—prioritizing effortless discovery, adaptive playback, and fluid responsiveness across desktop and mobile.",
    image: "/images/aniqora.jpg",
    imageAlt:
      "Ultra-thin matte black display resting on a travertine plinth inside a darkened gallery, showing a golden coastal anime landscape.",
    imageCaption: "PLATE 03 — ANIQORA / STREAMING & DISCOVERY PLATFORM",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HLS Adaptive Video",
      "REST APIs",
      "Edge Caching",
      "Framer Motion",
    ],
    overview:
      "Streaming interfaces are notoriously noisy—crowded carousels, aggressive pop-ups, and slow client bundles. Aniqora strips back the clutter to put the cinema and artwork first: calm spatial hierarchy, instant search and filtering across genres and seasons, persistent watch progress, and smooth playback across screens.",
    challenge:
      "Delivering fast initial catalog loads, rich media imagery without layout shift, and reliable episode-to-episode playback transitions on both desktop widescreens and mobile connections required thoughtful rendering and caching boundaries.",
    architecture: [
      "Combined server-side catalog rendering with smart client hydration for rapid first contentful paint and clean metadata.",
      "Engineered structured episode, season, and movie discovery flows with instant client search and keyboard-friendly controls.",
      "Integrated adaptive streaming playback states with clean resume-watching persistence and minimal, distraction-free controls.",
      "Tuned image dimensions, lazy loading, and aspect-ratio containers so artwork galleries stay crisp with zero visual jump.",
    ],
    highlights: [
      { label: "Experience", value: "Editorial Watch UI" },
      { label: "Catalog", value: "Movies & Anime" },
      { label: "Playback", value: "Adaptive & Responsive" },
      { label: "Design Ethos", value: "Zero Visual Clutter" },
    ],
  },
  {
    slug: "ping-virtual",
    index: "04",
    title: "Ping Virtual",
    subtitle: "Instant virtual numbers and OTP verification across platforms.",
    category: "Web Platforms",
    year: "2025",
    status: "Live Verification Platform",
    role: "Full-Stack Product Engineer",
    platform: "Web Platform & Automated Backend",
    summary:
      "A privacy-focused virtual phone number and one-time passcode verification platform designed to help users verify social media accounts and digital services reliably, with clean wallet flows and near-instant code delivery.",
    image: "/images/ping-virtual.jpg",
    imageAlt:
      "Brushed titanium smartphone showing six crisp verification code dots beside three brass and frosted glass tokens on warm limestone.",
    imageCaption: "PLATE 04 — PING VIRTUAL / IDENTITY & OTP PLATFORM",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Webhook Orchestration",
      "PostgreSQL",
      "Payment Integration",
      "Tailwind CSS",
    ],
    overview:
      "Verifying accounts across social platforms and online services often exposes personal phone numbers unnecessarily. Ping Virtual streamlines virtual number provisioning into a trustworthy, transparent workflow—allowing users to select a country and service, receive OTP codes cleanly inside a real-time inbox, and manage balances with total clarity.",
    challenge:
      "OTP verification systems are acutely time-sensitive and stateful. Handling provider webhooks, race conditions around expired numbers, automated refund logic when codes do not arrive, and clear transaction ledgers demanded rigorous backend correctness.",
    architecture: [
      "Built an idempotent order and ledger state machine ensuring balances, active leases, and automatic reversals stay strictly consistent.",
      "Engineered real-time polling and webhook intake pipelines to surface incoming verification codes with minimal delay.",
      "Designed a calm, confidence-inspiring selection interface that removes confusion around countries, services, and active timers.",
      "Structured provider adapters behind a clean internal interface so new telecom suppliers can be integrated cleanly.",
    ],
    highlights: [
      { label: "Core Workflow", value: "Lease → OTP → Verify" },
      { label: "Reliability", value: "Idempotent Ledger" },
      { label: "Privacy", value: "Dedicated Virtual Numbers" },
      { label: "UX Goal", value: "Clarity & Trust" },
    ],
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    index: "05",
    title: "Custom Client Websites & Launch Pages",
    kind: "Web Design & Engineering",
    stack: "Next.js · TypeScript · Motion",
    year: "2024—2026",
    description:
      "High-craft marketing sites, product launches, and editorial web experiences built for founders and independent brands.",
  },
  {
    index: "06",
    title: "Cross-Platform Mobile Utilities",
    kind: "Mobile Applications",
    stack: "React Native · Expo · REST APIs",
    year: "2025—2026",
    description:
      "Focused Android and cross-platform companion apps prioritizing tactile navigation, offline resilience, and fast startup.",
  },
  {
    index: "07",
    title: "Automation Bots & Media Pipelines",
    kind: "Backend Tooling",
    stack: "Node.js · Webhooks · Redis",
    year: "2024—2026",
    description:
      "Event-driven integrations connecting AI endpoints, media processors, and messaging workflows into dependable services.",
  },
  {
    index: "08",
    title: "Internal Dashboards & Admin Systems",
    kind: "Full-Stack Web Apps",
    stack: "Next.js · PostgreSQL · Auth",
    year: "2024—2025",
    description:
      "Purpose-built operational consoles, role-based access systems, and billing/order workflows tailored to lean teams.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
