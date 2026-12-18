"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileAppAnimatedShowcase } from "./MobileAppAnimatedShowcase";
import { useInView } from "./useInView";
import { useScrollProgress } from "./useScrollProgress";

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
/* Visual (image or animated phone)                                    */
/* ------------------------------------------------------------------ */

function ServiceVisual({ service, fill = false }: { service: ServiceDetail; fill?: boolean }) {
  if (service.id === "mobile-app") {
    return (
      <div className={`flex items-center justify-center bg-[#060028] ${fill ? "h-full w-full" : ""}`}>
        <div className="w-full">
          <MobileAppAnimatedShowcase />
        </div>
      </div>
    );
  }
  if (!service.image) return null;
  return fill ? (
    <Image
      src={service.image.src}
      alt={service.image.alt}
      fill
      sizes="(min-width: 1024px) 560px, 100vw"
      className="object-cover"
    />
  ) : (
    <Image
      src={service.image.src}
      alt={service.image.alt}
      width={service.image.width}
      height={service.image.height}
      sizes="100vw"
      className="h-auto w-full object-cover"
    />
  );
}

/* ------------------------------------------------------------------ */
/* One service chapter (left column)                                   */
/* ------------------------------------------------------------------ */

function ServiceChapter({
  service,
  index,
  total,
  active,
}: {
  service: ServiceDetail;
  index: number;
  total: number;
  active: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  // Staggered entrance that replays each time the chapter becomes active.
  const step = (order: number) => ({
    style: { transitionDelay: active ? `${order * 90}ms` : "0ms" },
    className: `transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-60"
    }`,
  });

  return (
    <article
      id={service.id}
      data-service-chapter={index}
      aria-labelledby={`${service.id}-heading`}
      className={`scroll-mt-24 py-16 transition-opacity duration-700 lg:flex lg:min-h-[100vh] lg:flex-col lg:justify-center lg:py-24 ${
        active ? "opacity-100" : "opacity-45"
      }`}
    >
      {/* Inline visual on small screens */}
      <div className="mb-8 overflow-hidden rounded-[16px] bg-[#080132] p-1.5 shadow-xl shadow-[#080132]/20 lg:hidden">
        <div className="overflow-hidden rounded-[12px]">
          <ServiceVisual service={service} />
        </div>
      </div>

      <div {...step(0)} className={`flex items-center gap-3 ${step(0).className}`}>
        <span className="bg-gradient-to-br from-[#FF8E01] to-[#f5447e] bg-clip-text font-display text-4xl font-bold leading-none text-transparent">
          {number}
        </span>
        <span className="h-px w-8 bg-[#080132]/20" />
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5447e]">
          {service.eyebrow}
        </span>
      </div>

      <h2
        id={`${service.id}-heading`}
        {...step(1)}
        className={`mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#080132] sm:text-[2.75rem] ${step(1).className}`}
      >
        {service.title}
      </h2>

      <p
        {...step(2)}
        className={`mt-4 text-sm leading-relaxed text-[#080132]/70 sm:text-base ${step(2).className}`}
      >
        {service.summary}
      </p>

      {/* Outcomes */}
      <ul {...step(3)} className={`mt-6 flex flex-wrap gap-x-5 gap-y-2 ${step(3).className}`}>
        {service.outcomes.map((outcome) => (
          <li key={outcome} className="flex items-center gap-2 text-sm font-semibold text-[#080132]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF8E01] text-[#080132]">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m3.5 8.5 3 3 6-7" />
              </svg>
            </span>
            {outcome}
          </li>
        ))}
      </ul>

      {/* What we build */}
      <div className="mt-9 grid gap-3 sm:grid-cols-2">
        {service.offerings.map((offering, oIdx) => (
          <div key={offering.title} {...step(4 + oIdx)}>
            <div className="group flex h-full gap-3.5 rounded-[12px] border border-[#080132]/8 bg-white p-4 shadow-[0_1px_2px_rgba(8,1,50,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8E01]/50 hover:shadow-lg hover:shadow-[#080132]/8">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#080132] text-[#FF8E01] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <ServiceIcon name={offering.icon} className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-[1.05rem] font-bold leading-snug text-[#080132]">
                  {offering.title}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[#080132]/65">{offering.body}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Process */}
      <div {...step(8)} className={`mt-9 ${step(8).className}`}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080132]/45">How we deliver</p>
        <ol className="relative mt-4 grid grid-cols-4 gap-2">
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[7px] h-[2px] bg-[#080132]/10" />
          <span
            aria-hidden="true"
            className={`absolute left-[12.5%] right-[12.5%] top-[7px] h-[2px] origin-left bg-gradient-to-r from-[#FF8E01] to-[#f5447e] transition-transform duration-[1400ms] ease-out ${
              active ? "scale-x-100 delay-700" : "scale-x-0"
            }`}
          />
          {service.process.map((processStep, sIdx) => (
            <li key={processStep} className="relative flex flex-col items-center text-center">
              <span
                style={{ transitionDelay: active ? `${800 + sIdx * 300}ms` : "0ms" }}
                className={`h-4 w-4 rounded-full border-2 transition-all duration-500 ${
                  active ? "border-[#FF8E01] bg-[#FF8E01] shadow-[0_0_12px_rgba(255,142,1,0.55)]" : "border-[#080132]/20 bg-[#F5F1E8]"
                }`}
              />
              <span className="mt-2 text-[11px] font-semibold leading-tight text-[#080132]/80 sm:text-xs">
                {processStep}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Tech + CTA */}
      <div {...step(9)} className={`mt-9 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between ${step(9).className}`}>
        <ul className="flex flex-wrap gap-1.5">
          {service.tech.map((tech) => (
            <li key={tech} className="rounded-full bg-[#080132]/[0.06] px-3 py-1 text-[11px] font-semibold text-[#080132]/75">
              {tech}
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="group relative inline-flex h-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#080132] px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#080132]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
        >
          <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-[#FF8E01] transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:scale-x-100" />
          <span className="relative z-10 transition-colors duration-300 group-hover:text-[#080132]">Discuss your project</span>
          <span aria-hidden="true" className="relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#080132]">&rarr;</span>
        </Link>
      </div>

      <span className="sr-only">
        Service {index + 1} of {total}
      </span>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Catalog: chapters on the left, pinned visual stage on the right     */
/* ------------------------------------------------------------------ */

export function ServicesCatalogSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackRef, progress] = useScrollProgress<HTMLDivElement>(0.5);
  const [headRef, headInView] = useInView<HTMLDivElement>(0.3);
  const total = SERVICE_SECTIONS.length;
  const active = SERVICE_SECTIONS[activeIndex];

  // The chapter crossing the middle of the viewport is the active one.
  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-service-chapter]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActiveIndex(Number((hit.target as HTMLElement).dataset.serviceChapter));
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services-catalog"
      aria-labelledby="services-catalog-heading"
      className="relative w-full bg-[#F5F1E8] px-6 pt-20 sm:px-10 sm:pt-28"
    >
      {/* Intro */}
      <div ref={headRef} className="mx-auto max-w-[1160px]">
        <div className="max-w-2xl">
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
          <p
            className={`mt-4 text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              headInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Scroll through how we design, build, launch and look after software for
            businesses across India, Singapore and Canada.
          </p>
        </div>
      </div>

      <div ref={trackRef} className="relative mx-auto mt-6 grid max-w-[1160px] lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* Chapters */}
        <div>
          {SERVICE_SECTIONS.map((service, idx) => (
            <ServiceChapter
              key={service.id}
              service={service}
              index={idx}
              total={total}
              active={idx === activeIndex}
            />
          ))}
        </div>

        {/* Pinned stage (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-[12vh] h-[76vh] max-h-[680px] py-2">
            <div className="relative h-full overflow-hidden rounded-[24px] bg-[#080132] p-2.5 shadow-[0_40px_90px_rgba(8,1,50,0.28)]">
              {/* Image stack with directional wipe */}
              <div className="relative h-full overflow-hidden rounded-[18px]">
                {SERVICE_SECTIONS.map((service, idx) => {
                  const state = idx === activeIndex ? "current" : idx < activeIndex ? "before" : "after";
                  return (
                    <div
                      key={service.id}
                      aria-hidden={state !== "current"}
                      className="absolute inset-0 transition-[clip-path,transform] duration-[1100ms] ease-[cubic-bezier(0.77,0,0.18,1)]"
                      style={{
                        clipPath:
                          state === "current"
                            ? "inset(0 0 0 0 round 18px)"
                            : state === "before"
                              ? "inset(0 0 100% 0 round 18px)"
                              : "inset(100% 0 0 0 round 18px)",
                        transform: state === "current" ? "scale(1)" : "scale(1.12)",
                        zIndex: state === "current" ? 2 : 1,
                      }}
                    >
                      <ServiceVisual service={service} fill />
                    </div>
                  );
                })}

                {/* Readability gradient */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#080132]/90 via-[#080132]/10 to-transparent" />

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-7">
                  <div key={active.id} className="flex items-end justify-between gap-6">
                    <div>
                      <p className="hero-word-reveal text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF8E01]">
                        {active.eyebrow}
                      </p>
                      <p className="hero-word-reveal mt-1.5 font-display text-3xl font-bold leading-tight text-white" style={{ animationDelay: "120ms" }}>
                        {active.title}
                      </p>
                    </div>
                    <p className="hero-word-reveal shrink-0 font-display text-5xl font-bold leading-none text-white/90" style={{ animationDelay: "200ms" }}>
                      {String(activeIndex + 1).padStart(2, "0")}
                      <span className="text-xl text-white/40"> / {String(total).padStart(2, "0")}</span>
                    </p>
                  </div>
                </div>

                {/* Progress rail with chapter jump links */}
                <nav aria-label="Services" className="absolute right-5 top-1/2 z-20 -translate-y-1/2">
                  <div className="relative flex flex-col items-center gap-4 py-1">
                    <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-white/15" />
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#FF8E01] to-[#f5447e]"
                      style={{ height: `${progress * 100}%` }}
                    />
                    {SERVICE_SECTIONS.map((service, idx) => (
                      <a
                        key={service.id}
                        href={`#${service.id}`}
                        aria-label={service.title}
                        aria-current={idx === activeIndex ? "true" : undefined}
                        className="group relative flex h-3 w-3 items-center justify-center"
                      >
                        <span
                          className={`h-3 w-3 rounded-full border-2 transition-all duration-500 ${
                            idx <= activeIndex ? "border-[#FF8E01] bg-[#FF8E01]" : "border-white/40 bg-[#080132]"
                          } ${idx === activeIndex ? "scale-125 shadow-[0_0_14px_rgba(255,142,1,0.8)]" : ""}`}
                        />
                        <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#080132] opacity-0 shadow-lg transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
                          {service.nav}
                        </span>
                      </a>
                    ))}
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
