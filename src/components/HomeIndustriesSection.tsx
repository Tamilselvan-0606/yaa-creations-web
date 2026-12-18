"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { useInView } from "./useInView";

type IndustryIcon =
  | "health"
  | "finance"
  | "retail"
  | "education"
  | "logistics"
  | "hospitality"
  | "realestate";

const INDUSTRIES: { name: string; icon: IndustryIcon; examples: string }[] = [
  { name: "Healthcare", icon: "health", examples: "Clinic management, telemedicine and patient records" },
  { name: "Finance & Banking", icon: "finance", examples: "Mobile banking, investment platforms and secure payments" },
  { name: "Retail & E-commerce", icon: "retail", examples: "Online stores, inventory and customer engagement" },
  { name: "Education", icon: "education", examples: "Learning platforms, student portals and assessments" },
  { name: "Logistics", icon: "logistics", examples: "Shipment tracking, fleet and warehouse management" },
  { name: "Hospitality", icon: "hospitality", examples: "Booking engines, guest services and venue management" },
  { name: "Real Estate", icon: "realestate", examples: "Property listings, CRM and virtual tours" },
];

function IndustryGlyph({ icon }: { icon: IndustryIcon }) {
  const common = {
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-8 w-8",
    "aria-hidden": true,
  };

  switch (icon) {
    case "health":
      return (
        <svg {...common}>
          <path d="M14 24s-9-5.3-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.7-9 12-9 12Z" />
          <path d="M9 14h3l1.5-3 2 6 1.5-3h2" />
        </svg>
      );
    case "finance":
      return (
        <svg {...common}>
          <path d="M4 11 14 5l10 6" />
          <path d="M6 11v9M11 11v9M17 11v9M22 11v9" />
          <path d="M4 23h20" />
        </svg>
      );
    case "retail":
      return (
        <svg {...common}>
          <path d="M5 8h18l-1.6 10.5a2 2 0 0 1-2 1.5H8.6a2 2 0 0 1-2-1.5L5 8Z" />
          <path d="M10 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    case "education":
      return (
        <svg {...common}>
          <path d="m3 11 11-5 11 5-11 5-11-5Z" />
          <path d="M8 13.5V19c3.5 2.5 8.5 2.5 12 0v-5.5" />
          <path d="M25 11v6" />
        </svg>
      );
    case "logistics":
      return (
        <svg {...common}>
          <path d="M3 7h13v11H3zM16 11h5l3 4v3h-8" />
          <circle cx="8" cy="20" r="2" />
          <circle cx="20" cy="20" r="2" />
        </svg>
      );
    case "hospitality":
      return (
        <svg {...common}>
          <path d="M4 20h20M6 20a8 8 0 0 1 16 0" />
          <path d="M14 9V7M12 7h4" />
        </svg>
      );
    case "realestate":
      return (
        <svg {...common}>
          <path d="M4 13 14 5l10 8" />
          <path d="M7 11v12h14V11" />
          <path d="M12 23v-6h4v6" />
        </svg>
      );
  }
}

function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
}

export function HomeIndustriesSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.12);
  const marqueeItems = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-industries-heading"
      className="relative isolate w-full overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Industries we serve
          </p>
          <h2
            id="home-industries-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.6rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Domain knowledge across <span className="text-[#FF8E01]">seven sectors.</span>
          </h2>
          <p
            className={`mt-4 text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            We learn how your industry works before we write a line of code, so the
            software fits the rules, the workflows and the people who use it.
          </p>
        </div>
      </div>

      {/* Infinite marquee band */}
      <div
        aria-hidden="true"
        className={`relative mt-12 bg-[#080132] py-4 transition-opacity duration-1000 ${
          inView ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex w-max gallery-marquee-left">
          {marqueeItems.map((industry, idx) => (
            <span
              key={`${industry.name}-${idx}`}
              className="flex items-center gap-6 px-6 font-display text-xl font-bold whitespace-nowrap text-white sm:text-2xl"
            >
              {industry.name}
              <span className="text-[#FF8E01]">&#10022;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Industry cards */}
      <div className="relative z-10 mx-auto mt-14 max-w-[1160px] px-4 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.name}
              onMouseMove={trackSpotlight}
              style={{ transitionDelay: inView ? `${150 + idx * 80}ms` : "0ms" }}
              className={`expertise-spotlight-card group relative overflow-hidden rounded-[4px] border border-[#080132]/10 bg-[#F5F1E8]/60 p-6 transition-all duration-700 hover:-translate-y-1.5 hover:border-[#FF8E01]/50 hover:shadow-xl hover:shadow-[#080132]/10 ${
                idx === INDUSTRIES.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
              } ${inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <div className="relative z-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-[4px] bg-[#080132] text-[#FF8E01] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <IndustryGlyph icon={industry.icon} />
                </div>
                <h3 className="mt-5 text-xl text-[#080132]">{industry.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080132]/70">
                  {industry.examples}
                </p>
              </div>
            </article>
          ))}

          {/* CTA tile completing the grid */}
          <article
            style={{ transitionDelay: inView ? `${150 + INDUSTRIES.length * 80}ms` : "0ms" }}
            className={`relative hidden overflow-hidden rounded-[4px] bg-gradient-to-br from-[#FF8E01] to-[#f5447e] p-6 text-white transition-all duration-700 lg:flex lg:flex-col lg:justify-between ${
              inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <span
              aria-hidden="true"
              className="about-core-ripple absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-white/40"
            />
            <h3 className="relative text-2xl leading-snug text-white">
              Don&apos;t see your industry?
            </h3>
            <Link
              href="/contact"
              className="relative mt-6 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-white"
            >
              Talk to us <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
