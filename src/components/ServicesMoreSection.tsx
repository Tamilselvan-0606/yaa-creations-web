"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { useInView } from "./useInView";

const MORE_SERVICES = [
  {
    id: "ui-ux",
    tab: "UI/UX Design",
    title: "UI/UX Design",
    summary:
      "Research-led product design that makes complex software feel simple. We validate ideas with real users before a single line of production code is written.",
    deliverables: [
      "User research & journey mapping",
      "Wireframes & clickable prototypes",
      "Design systems & component libraries",
      "Usability testing & accessibility reviews",
    ],
    tools: ["Figma", "Design Systems", "WCAG", "Prototyping"],
    glyph: "M6 22 18 10l4 4L10 26H6v-4ZM16 12l4 4",
  },
  {
    id: "automation",
    tab: "Process Automation",
    title: "Business Process Automation",
    summary:
      "Replace manual hand-offs, spreadsheets and email chains with connected, auditable workflows that run themselves and tell you when something needs attention.",
    deliverables: [
      "Workflow & approval automation",
      "Intelligent document processing",
      "System-to-system integrations",
      "Dashboards & real-time alerts",
    ],
    tools: ["RPA", "AI/OCR", "Webhooks", "Power Automate"],
    glyph: "M14 4v4M14 20v4M4 14h4M20 14h4M7 7l3 3M18 18l3 3M7 21l3-3M18 10l3-3M14 11a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z",
  },
  {
    id: "cloud",
    tab: "Cloud & Integration",
    title: "Cloud Solutions & Integration",
    summary:
      "Design, migrate and run cloud environments that scale with demand, with DevOps pipelines and API integrations that keep every system in sync.",
    deliverables: [
      "Cloud architecture & migration",
      "CI/CD pipelines & DevOps",
      "API design & third-party integrations",
      "Cost optimisation & monitoring",
    ],
    tools: ["AWS", "Azure", "Google Cloud", "Docker"],
    glyph: "M8 21a5 5 0 0 1-.6-10A7 7 0 0 1 21 10.5 5.3 5.3 0 0 1 20.5 21H8Z",
  },
  {
    id: "staff-augmentation",
    tab: "Staff Augmentation",
    title: "Staff Augmentation",
    summary:
      "Scale your team in days, not months. Dedicated developers, designers and QA engineers who join your processes, tools and stand-ups from day one.",
    deliverables: [
      "Dedicated developers & designers",
      "QA & test automation engineers",
      "Cloud, DevOps & data specialists",
      "Flexible monthly engagement",
    ],
    tools: ["React", "Node.js", ".NET", "Flutter"],
    glyph: "M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 24c0-4 3-7 7-7s7 3 7 7M19 12a3 3 0 1 0 0-6M21 17c2.5.5 4 3 4 6",
  },
] as const;

export function ServicesMoreSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.15);
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const service = MORE_SERVICES[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = (active + delta + MORE_SERVICES.length) % MORE_SERVICES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      ref={sectionRef}
      id="more-services"
      aria-labelledby="services-more-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-16 text-white sm:px-8 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute -right-32 -top-20 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.2)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="max-w-2xl">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#FF8E01] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            More ways we help
          </p>
          <h2
            id="services-more-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            From AI prototype <span className="hero-text-shimmer">to production platform.</span>
          </h2>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Additional services"
          onKeyDown={onKeyDown}
          className={`relative mt-10 grid grid-cols-2 gap-1 rounded-[6px] border border-white/10 bg-white/[0.04] p-1 transition-all delay-200 duration-700 lg:grid-cols-4 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {/* Sliding indicator (desktop: one row of four) */}
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 hidden rounded-[4px] bg-[#FF8E01] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block"
            style={{ width: "calc((100% - 0.5rem - 0.75rem) / 4)", transform: `translateX(calc(${active} * (100% + 0.25rem)))` }}
          />
          {MORE_SERVICES.map((item, idx) => {
            const selected = idx === active;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`more-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`more-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(idx)}
                className={`relative z-10 rounded-[4px] px-3 py-3 text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] sm:text-base ${
                  selected
                    ? "bg-[#FF8E01] text-[#080132] lg:bg-transparent"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.tab}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          key={service.id}
          id={`more-panel-${service.id}`}
          role="tabpanel"
          aria-labelledby={`more-tab-${service.id}`}
          className={`mt-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] ${inView ? "" : "opacity-0"}`}
        >
          <div>
            <h3 className="brand-spotlight-enter text-3xl text-white sm:text-4xl">{service.title}</h3>
            <p
              className="brand-spotlight-enter mt-4 max-w-xl text-sm leading-relaxed text-slate-300/85 sm:text-base"
              style={{ animationDelay: "60ms" }}
            >
              {service.summary}
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item, idx) => (
                <li
                  key={item}
                  className="brand-feature-reveal flex items-start gap-3 rounded-[4px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/90"
                  style={{ animationDelay: `${120 + idx * 70}ms` }}
                >
                  <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF8E01]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              {service.tools.map((tool, idx) => (
                <span
                  key={tool}
                  className="brand-spotlight-enter rounded-full border border-[#f5447e]/40 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#f5447e]"
                  style={{ animationDelay: `${400 + idx * 60}ms` }}
                >
                  {tool}
                </span>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#FF8E01] transition-all hover:gap-3"
            >
              Discuss {service.tab.toLowerCase()} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Animated emblem */}
          <div aria-hidden="true" className="relative mx-auto h-64 w-64 sm:h-80 sm:w-80">
            <div className="about-orbit-spin absolute inset-0 rounded-full border border-dashed border-white/20">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF8E01] shadow-[0_0_16px_#FF8E01]" />
            </div>
            <div className="about-orbit-reverse absolute inset-8 rounded-full border border-[#f5447e]/40">
              <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#f5447e] shadow-[0_0_14px_#f5447e]" />
            </div>
            <div className="brand-spotlight-enter absolute inset-16 flex items-center justify-center rounded-full bg-gradient-to-br from-[#FF8E01] to-[#f5447e] shadow-[0_0_60px_rgba(255,142,1,0.35)]">
              <span className="about-core-ripple absolute inset-0 rounded-full border-2 border-[#FF8E01]/60" />
              <svg viewBox="0 0 28 28" className="h-16 w-16 text-white sm:h-20 sm:w-20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={service.glyph} />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
