"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "./useInView";
import { usePrefersReducedMotion } from "./useScrollProgress";

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const ICON_PATHS = {
  erp: "M3 5h18v4H3zM3 11h8v8H3zM13 11h8v3h-8zM13 16h8v3h-8z",
  saas: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4 4 0 0 1 0 9H7ZM9 14h6",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3M12 15v2",
  migrate: "M4 8h13l-3-3M20 16H7l3 3",
  portal: "M3 4h18v14H3zM3 8h18M8 21h8M7 12h4M7 15h7",
  design: "M4 20 15.5 8.5l3 3L7 23H4v-3ZM14 10l3 3M17 7l2.5-2.5 3 3L20 10",
  speed: "M12 14l4-5M4 18a8 8 0 1 1 16 0",
  card: "M3 6h18v12H3zM3 10h18M7 15h3",
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2",
  sync: "M20 8a8 8 0 0 0-14.5-2M4 4v4h4M4 16a8 8 0 0 0 14.5 2M20 20v-4h-4",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2ZM10 21h4",
  store: "M4 9l1.5-5h13L20 9M4 9h16v11H4zM9 20v-5h6v5",
  chart: "M4 20h16M7 16v-5M12 16V7M17 16V9",
  chat: "M4 5h16v11H9l-5 4V5ZM8 9h8M8 12h5",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  pipeline: "M3 5h6v5H3zM15 14h6v5h-6zM9 7.5h3a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4M6 12l3-3 3 3 4-4",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3ZM9 12l2 2 4-4",
  gauge: "M4 18a8 8 0 1 1 16 0M12 18l3-6M8 18h8",
  sparkle: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z",
} as const;

type IconName = keyof typeof ICON_PATHS;

function ServiceIcon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

interface ServiceDetail {
  id: string;
  nav: string;
  title: string;
  eyebrow: string;
  summary: string;
  outcomes: readonly string[];
  offerings: readonly { title: string; body: string; icon: IconName }[];
  process: readonly string[];
  tech: readonly string[];
  image?: { src: string; alt: string; width: number; height: number };
}

const SERVICE_SECTIONS: readonly ServiceDetail[] = [
  {
    id: "custom-software",
    nav: "Custom Software",
    title: "Custom Software Development",
    eyebrow: "Built around your business",
    summary:
      "We design and build software that fits the way your business actually works. From ERP and CRM to multi-tenant SaaS platforms, we replace rigid spreadsheets and disconnected tools with one secure, scalable system your team will enjoy using.",
    outcomes: ["One source of truth", "Less manual work", "Built to scale"],
    offerings: [
      {
        title: "ERP, CRM & Inventory Systems",
        body: "Unify sales, stock, finance and operations in a single platform shaped to your workflows.",
        icon: "erp",
      },
      {
        title: "Multi-Tenant SaaS Products",
        body: "Subscription-ready architecture with tenant isolation, billing and admin consoles.",
        icon: "saas",
      },
      {
        title: "Role-Based Access & Audit",
        body: "Granular permissions, approval chains and complete audit trails for compliance.",
        icon: "lock",
      },
      {
        title: "Legacy Modernisation",
        body: "Move ageing desktop and on-premise systems to modern cloud apps without losing data.",
        icon: "migrate",
      },
    ],
    process: ["Discover & scope", "Design & prototype", "Build in sprints", "Launch & support"],
    tech: ["Microservices", "REST & GraphQL", "PostgreSQL", ".NET", "Node.js", "Cloud Native"],
    image: {
      src: "/images/image copy 7.png",
      alt: "Custom software development workstation showing code architecture, cloud services, APIs, and multi-device applications",
      width: 768,
      height: 512,
    },
  },
  {
    id: "web-development",
    nav: "Web Development",
    title: "Web Development",
    eyebrow: "Fast, accessible, SEO-ready",
    summary:
      "From high-converting corporate websites to complex enterprise portals, we craft web applications that load fast, rank well and stay reliable as your traffic and business grow.",
    outcomes: ["Faster load times", "Higher search visibility", "Accessible to everyone"],
    offerings: [
      {
        title: "Web Portals & Dashboards",
        body: "Customer, partner and admin portals with real-time data and clean, focused interfaces.",
        icon: "portal",
      },
      {
        title: "Responsive Design Systems",
        body: "Reusable UI components that look and work beautifully on every screen size.",
        icon: "design",
      },
      {
        title: "Performance & SEO",
        body: "Server-side rendering, edge caching and Core Web Vitals tuning for speed and search.",
        icon: "speed",
      },
      {
        title: "Payments & Integrations",
        body: "Secure checkouts, payment gateways and connections to the tools you already use.",
        icon: "card",
      },
    ],
    process: ["Plan & sitemap", "UX & visual design", "Develop & test", "Optimise & launch"],
    tech: ["Next.js", "React", "TypeScript", "Node.js", "Angular", "PHP"],
    image: {
      src: "/images/image copy 8.png",
      alt: "Software engineer building modern web applications on a desktop workstation",
      width: 740,
      height: 493,
    },
  },
  {
    id: "mobile-app",
    nav: "Mobile Apps",
    title: "Mobile App Development",
    eyebrow: "Apps your users love",
    summary:
      "Deliver intuitive mobile experiences your customers and field teams love, combining smooth native-feeling performance, offline resilience and seamless cloud synchronisation.",
    outcomes: ["One codebase, two stores", "Works offline", "Smooth native feel"],
    offerings: [
      {
        title: "iOS & Android Apps",
        body: "Cross-platform apps from a single codebase, with native modules where it matters.",
        icon: "phone",
      },
      {
        title: "Offline-First & Real-Time Sync",
        body: "Keep working without a signal; data syncs automatically when you reconnect.",
        icon: "sync",
      },
      {
        title: "Push & Biometric Auth",
        body: "Timely notifications plus fingerprint and face login for secure, fast access.",
        icon: "bell",
      },
      {
        title: "Store Release Management",
        body: "App Store and Play Store submissions, reviews, updates and version roll-outs.",
        icon: "store",
      },
    ],
    process: ["Prototype", "Build & integrate", "Test on real devices", "Publish & grow"],
    tech: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "REST APIs"],
    image: {
      src: "/images/image copy 9.png",
      alt: "Smartphone surrounded by connected app icons for cloud, messaging, location, payments and security above a city skyline at dusk",
      width: 750,
      height: 422,
    },
  },
  {
    id: "ai-ml",
    nav: "AI & ML",
    title: "AI & ML Development",
    eyebrow: "Practical, measurable AI",
    summary:
      "Turn your operational data into a measurable competitive edge with custom machine-learning models, intelligent document processing and AI assistants trained on your own knowledge.",
    outcomes: ["Smarter decisions", "Less manual effort", "Answers grounded in your data"],
    offerings: [
      {
        title: "Predictive Analytics",
        body: "Forecast demand, churn and risk from historical data so you can act earlier.",
        icon: "chart",
      },
      {
        title: "AI Assistants & Knowledge Search",
        body: "Chatbots and RAG search that answer from your documents, with sources.",
        icon: "chat",
      },
      {
        title: "Document & Workflow Automation",
        body: "Extract, classify and route data from invoices, forms and records automatically.",
        icon: "doc",
      },
      {
        title: "Data Pipelines & Monitoring",
        body: "Reliable data flows and model monitoring that keep predictions accurate over time.",
        icon: "pipeline",
      },
    ],
    process: ["Assess your data", "Prototype & validate", "Train & integrate", "Monitor & improve"],
    tech: ["Python", "LLM Workflows", "RAG", "Predictive ML", "Computer Vision", "Data Pipelines"],
    image: {
      src: "/images/image copy 10.png",
      alt: "Engineer working on a laptop with artificial intelligence and neural network workflows",
      width: 626,
      height: 417,
    },
  },
  {
    id: "maintenance-support",
    nav: "Maintenance",
    title: "Maintenance & Support",
    eyebrow: "Long after launch",
    summary:
      "Keep mission-critical systems secure, fast and dependable long after go-live with SLA-backed engineering support, proactive monitoring and continuous optimisation.",
    outcomes: ["Fewer outages", "Up-to-date security", "Predictable costs"],
    offerings: [
      {
        title: "Monitoring & Incident Response",
        body: "Uptime and error monitoring with fast, structured response when something breaks.",
        icon: "monitor",
      },
      {
        title: "Security Patching & Hardening",
        body: "Regular updates, vulnerability fixes and compliance hardening for peace of mind.",
        icon: "shield",
      },
      {
        title: "Performance & Cost Tuning",
        body: "Database tuning, caching and cloud right-sizing to keep apps fast and bills lean.",
        icon: "gauge",
      },
      {
        title: "Enhancements & Retainers",
        body: "A dedicated team for new features and improvements on a flexible monthly plan.",
        icon: "sparkle",
      },
    ],
    process: ["Audit", "Stabilise", "Monitor", "Improve continuously"],
    tech: ["Observability", "CI/CD", "Zero-Downtime Deploys", "Automated Backups", "SLA Support"],
    image: {
      src: "/images/image copy 11.png",
      alt: "Systems engineer monitoring and maintaining enterprise server rack infrastructure",
      width: 683,
      height: 360,
    },
  },
] as const;

/* ------------------------------------------------------------------ */
/* Scroll helpers                                                      */
/* ------------------------------------------------------------------ */

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const easeOut = (v: number) => 1 - Math.pow(1 - v, 3);

/** 0 when the element's top reaches the top of the screen, 1 when its pinned stretch is over. */
function usePinProgress<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      setValue(distance > 0 ? clamp01(-rect.top / distance) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  return [ref, value] as const;
}

/* ------------------------------------------------------------------ */
/* Shared content blocks                                               */
/* ------------------------------------------------------------------ */

function ChapterIntro({ service, index, total }: { service: ServiceDetail; index: number; total: number }) {
  return (
    <>
      <p className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#FF8E01]">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-[#FF8E01]/60" />
        {service.eyebrow}
      </p>
      <h3
        id={`${service.id}-heading`}
        className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]"
      >
        {service.title}
      </h3>
      <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-white/80 sm:text-base">{service.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {service.outcomes.map((outcome) => (
          <li
            key={outcome}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-sans text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm sm:text-sm"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FF8E01]" />
            {outcome}
          </li>
        ))}
      </ul>
    </>
  );
}

function OfferingCard({ offering }: { offering: ServiceDetail["offerings"][number] }) {
  return (
    <div className="group h-full rounded-[10px] bg-white/[0.08] p-5 ring-1 ring-white/15 backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.14] hover:ring-[#FF8E01]/60">
      <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#FF8E01] text-[#080132] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
        <ServiceIcon name={offering.icon} />
      </span>
      <p className="mt-4 font-sans text-sm font-semibold text-white sm:text-base">{offering.title}</p>
      <p className="mt-1.5 font-sans text-xs leading-relaxed text-white/70 sm:text-sm">{offering.body}</p>
    </div>
  );
}

function ChapterImage({ service, sizes }: { service: ServiceDetail; sizes: string }) {
  if (!service.image) return null;
  return <Image src={service.image.src} alt={service.image.alt} fill sizes={sizes} className="object-cover" />;
}

/* ------------------------------------------------------------------ */
/* Desktop: pinned "zoom into the service" chapter                     */
/* ------------------------------------------------------------------ */

function ZoomChapter({ service, index, total }: { service: ServiceDetail; index: number; total: number }) {
  const [ref, q] = usePinProgress<HTMLElement>(true);

  // Phase 1 (0 → .32): the photo grows from a card to full screen.
  const grow = easeOut(clamp01(q / 0.32));
  // Phase 2 (.28 → .5): story text rises in.
  const story = easeOut(clamp01((q - 0.28) / 0.2));
  // Phase 3 (.38 → .7): offerings pop in one by one.
  const offeringIn = (i: number) => easeOut(clamp01((q - 0.38 - i * 0.06) / 0.14));
  // Phase 4 (.55 → .85): the process timeline draws itself.
  const line = clamp01((q - 0.55) / 0.3);
  const stepsLit = Math.round(line * service.process.length);

  return (
    <section
      ref={ref}
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className="relative h-[280vh]"
    >
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        {/* Title shown before the photo takes over */}
        <div
          className="absolute inset-x-0 top-[7vh] z-0 text-center"
          style={{ opacity: 1 - grow, transform: `translateY(${grow * -40}px)` }}
          aria-hidden="true"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e]">
            Service {String(index + 1).padStart(2, "0")}
          </p>
          <p className="mt-2 font-display text-4xl font-bold tracking-tight text-[#080132] xl:text-5xl">{service.title}</p>
        </div>

        {/* Photo: card → full screen */}
        <div
          className="absolute inset-0 z-10 overflow-hidden bg-[#080132]"
          style={{
            clipPath: `inset(${(1 - grow) * 24}% ${(1 - grow) * 27}% ${(1 - grow) * 12}% ${(1 - grow) * 27}% round ${(1 - grow) * 28}px)`,
          }}
        >
          <div className="absolute inset-0" style={{ transform: `scale(${1.25 - grow * 0.25})` }}>
            <ChapterImage service={service} sizes="100vw" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080132] via-[#080132]/85 to-[#080132]/45"
            style={{ opacity: 0.35 + grow * 0.65 }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080132] via-transparent to-transparent"
            style={{ opacity: grow }}
          />
        </div>

        {/* Content over the photo */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center px-10 xl:px-16">
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 lg:grid-cols-[1fr_1.05fr] xl:gap-16">
            <div
              style={{ opacity: story, transform: `translateY(${(1 - story) * 50}px)` }}
              inert={story < 0.5 ? true : undefined}
            >
              <ChapterIntro service={service} index={index} total={total} />
              <Link
                href="/contact"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#FF8E01] px-7 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Discuss your project <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <ul className="grid grid-cols-2 gap-4">
              {service.offerings.map((offering, i) => {
                const o = offeringIn(i);
                return (
                  <li
                    key={offering.title}
                    style={{ opacity: o, transform: `translateY(${(1 - o) * 40}px) scale(${0.94 + o * 0.06})` }}
                  >
                    <OfferingCard offering={offering} />
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Process timeline */}
          <div
            className="mx-auto mt-10 w-full max-w-[1240px]"
            style={{ opacity: clamp01(line * 4) }}
          >
            <div className="flex items-baseline justify-between gap-6">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">How we deliver</p>
              <p className="hidden truncate font-sans text-xs text-white/55 xl:block">
                {service.tech.join("  ·  ")}
              </p>
            </div>
            <div className="relative mt-4">
              <div aria-hidden="true" className="absolute left-0 right-0 top-[7px] h-[2px] bg-white/15">
                <div
                  className="h-full origin-left bg-gradient-to-r from-[#FF8E01] to-[#f5447e]"
                  style={{ transform: `scaleX(${line})` }}
                />
              </div>
              <ol className="relative grid grid-cols-4 gap-4">
                {service.process.map((step, i) => {
                  const lit = i < stepsLit;
                  return (
                    <li key={step} className="font-sans">
                      <span
                        aria-hidden="true"
                        className={`block h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                          lit ? "scale-110 border-[#FF8E01] bg-[#FF8E01] shadow-[0_0_14px_#FF8E01]" : "border-white/40 bg-[#080132]"
                        }`}
                      />
                      <p className={`mt-3 text-sm font-semibold transition-colors duration-300 ${lit ? "text-white" : "text-white/45"}`}>
                        <span className="mr-2 tabular-nums text-[#FF8E01]">{String(i + 1).padStart(2, "0")}</span>
                        {step}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile / reduced motion: stacked chapter                            */
/* ------------------------------------------------------------------ */

function StackedChapter({ service, index, total }: { service: ServiceDetail; index: number; total: number }) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  return (
    <section
      ref={ref}
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className={`scroll-mt-24 px-4 pb-6 transition-all duration-700 sm:px-8 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[16px] bg-[#080132]">
        <div className="relative aspect-[16/9] sm:aspect-[21/9]">
          <ChapterImage service={service} sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#080132] via-[#080132]/30 to-transparent" />
        </div>
        <div className="relative -mt-12 px-6 pb-8 sm:px-10 sm:pb-10">
          <ChapterIntro service={service} index={index} total={total} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.offerings.map((offering) => (
              <li key={offering.title}>
                <OfferingCard offering={offering} />
              </li>
            ))}
          </ul>
          <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {service.process.map((step, i) => (
              <li key={step} className="font-sans text-sm font-semibold text-white/85">
                <span className="mr-2 tabular-nums text-[#FF8E01]">{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
          <Link
            href="/contact"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#FF8E01] px-7 font-display text-sm font-bold uppercase tracking-wider text-[#080132] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Discuss your project <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function ServicesCatalogSection() {
  const [headRef, headInView] = useInView<HTMLDivElement>(0.3);
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const pinned = isDesktop && !reduced;
  const total = SERVICE_SECTIONS.length;

  return (
    <section
      id="services-catalog"
      aria-labelledby="services-catalog-heading"
      className="relative w-full bg-[#F5F1E8] pt-20 sm:pt-28"
    >
      {/* Intro */}
      <div ref={headRef} className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
                headInView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              What we do
            </p>
            <h2
              id="services-catalog-heading"
              className={`mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-5xl ${
                headInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              Five core services. <span className="text-[#FF8E01]">One accountable team.</span>
            </h2>
          </div>
          <p
            className={`font-sans text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              headInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Scroll through how we design, build, launch and look after software for
            businesses across India, Singapore and Canada.
          </p>
        </div>

        {/* Jump links */}
        <ul className="mt-8 flex flex-wrap gap-2">
          {SERVICE_SECTIONS.map((service, idx) => (
            <li
              key={service.id}
              style={{ transitionDelay: headInView ? `${250 + idx * 70}ms` : "0ms" }}
              className={`transition-all duration-500 ${headInView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <a
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#080132]/15 bg-white px-4 py-2 font-sans text-sm font-semibold text-[#080132]/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF8E01] hover:text-[#080132] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                <span className="tabular-nums text-[#FF8E01]">{String(idx + 1).padStart(2, "0")}</span>
                {service.nav}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 sm:mt-16">
        {SERVICE_SECTIONS.map((service, idx) =>
          pinned ? (
            <ZoomChapter key={service.id} service={service} index={idx} total={total} />
          ) : (
            <StackedChapter key={service.id} service={service} index={idx} total={total} />
          ),
        )}
      </div>
    </section>
  );
}
