"use client";

import Image from "next/image";
import { useState } from "react";
import { usePrefersReducedMotion, useScrollProgress } from "./useScrollProgress";

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const easeOut = (v: number) => 1 - Math.pow(1 - v, 3);

/* Scroll progress (0..1 through the section) at which each pillar is reached. */
const LINE_START = 0.08;
const LINE_SPAN = 0.42;
const pillarAt = (idx: number) => LINE_START + (LINE_SPAN * idx) / 3;

interface ValueItem {
  id: string;
  step: string;
  title: string;
  description: string;
  accent: "amber" | "navy";
  icon: "vision" | "mission" | "global" | "excellence";
}

const VALUE_ITEMS: readonly ValueItem[] = [
  {
    id: "vision",
    step: "01",
    title: "Our Vision",
    description:
      "To be the premier technology partner that transforms businesses through intelligent, innovative, and strategic digital solutions.",
    accent: "amber",
    icon: "vision",
  },
  {
    id: "mission",
    step: "02",
    title: "Our Mission",
    description:
      "Our mission is to deliver exceptional software development services that convert business challenges into seamless, efficient digital solutions.",
    accent: "navy",
    icon: "mission",
  },
  {
    id: "global-perspective",
    step: "03",
    title: "Global Perspective",
    description:
      "While we operate with a global mindset, we maintain a nuanced understanding of local market dynamics, locally relevant.",
    accent: "amber",
    icon: "global",
  },
  {
    id: "excellence",
    step: "04",
    title: "Commitment To Excellence",
    description:
      "At Yaa Creations, we don't just develop software — we engineer digital experiences, business growth, and competitive advantages.",
    accent: "navy",
    icon: "excellence",
  },
] as const;

function ValueIcon({ icon }: { icon: ValueItem["icon"] }) {
  if (icon === "vision") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    );
  }

  if (icon === "mission") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (icon === "global") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8" />
        <path d="M3.6 15h16.8" />
        <path d="M12 3a13.5 13.5 0 0 1 0 18" />
        <path d="M12 3a13.5 13.5 0 0 0 0 18" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="m12 3 2.6 5.26L20.4 9.1l-4.2 4.1.99 5.79L12 16.25 6.81 18.99l.99-5.79-4.2-4.1 5.8-.84L12 3Z" />
    </svg>
  );
}

export function OurValuesSection() {
  const [sectionRef, progress] = useScrollProgress<HTMLElement>(0.8);
  const reduced = usePrefersReducedMotion();
  const [hoverId, setHoverId] = useState<string | null>(null);

  const headerIn = easeOut(clamp01(progress / 0.08));
  // The track starts at the first medallion and ends at the last one.
  const lineFill = clamp01((progress - LINE_START) / LINE_SPAN);
  const reachedCount = VALUE_ITEMS.filter((_, idx) => progress >= pillarAt(idx) - 0.001).length;
  const scrollActive = reduced ? 0 : Math.max(0, reachedCount - 1);
  const activeId = hoverId ?? VALUE_ITEMS[scrollActive].id;
  const drift = reduced ? 0 : progress - 0.5;

  return (
    <section
      id="our-values"
      ref={sectionRef}
      aria-labelledby="our-values-heading"
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* Editorial architectural background image with soft ivory scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/our-values-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-90 will-change-transform"
          style={{ transform: `translateY(${drift * -60}px) scale(1.1)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5F1E8]/55 via-[#F5F1E8]/30 to-[#F5F1E8]/55" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px]">
        {/* Section header */}
        <div
          className="text-center"
          style={{ opacity: headerIn, transform: `translateY(${(1 - headerIn) * 30}px)` }}
        >
          <h2
            id="our-values-heading"
            className="text-3xl font-bold tracking-tight text-[#080132] sm:text-4xl lg:text-[2.75rem]"
          >
            Our Values
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-sans text-sm leading-relaxed text-[#080132]/75 sm:text-base">
            The guiding principles behind every product, partnership, and client
            success story at Yaa Creations.
          </p>
        </div>

        {/* Continuous progression track on desktop */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-[2px] bg-[#080132]/12 lg:block"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-[#FF8E01] via-[#080132] to-[#FF8E01]"
              style={{ transform: `scaleX(${lineFill})` }}
            />
            {/* Spark that travels with the drawing line */}
            <span
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF8E01] shadow-[0_0_14px_#FF8E01] transition-opacity duration-300"
              style={{ left: `${lineFill * 100}%`, opacity: lineFill > 0 && lineFill < 1 ? 1 : 0 }}
            />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              const isAmber = item.accent === "amber";
              const reached = progress >= pillarAt(idx) - 0.001;
              // Card tips up into place just before the line reaches its medallion.
              const rise = easeOut(clamp01((progress - (pillarAt(idx) - 0.1)) / 0.14));

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoverId(item.id)}
                  onMouseLeave={() => setHoverId(null)}
                  style={{
                    opacity: rise,
                    transform: `translateY(${(1 - rise) * 70}px) rotateX(${(1 - rise) * 22}deg)`,
                    transformOrigin: "50% 0%",
                  }}
                  className="group flex flex-col items-center"
                >
                  {/* Step milestone medallion */}
                  <div
                    className={`relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-md transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-[#FF8E01] bg-[#FF8E01] text-[#080132] shadow-[#FF8E01]/30"
                        : !reached
                          ? "border-[#080132]/20 bg-white text-[#080132]/40"
                          : isAmber
                          ? "border-[#FF8E01] bg-white text-[#FF8E01] group-hover:scale-105"
                          : "border-[#080132] bg-[#080132] text-[#FF8E01] group-hover:scale-105"
                    }`}
                  >
                    {isActive && !reduced && (
                      <span
                        aria-hidden="true"
                        className="about-core-ripple absolute inset-0 rounded-full border-2 border-[#FF8E01]/70"
                      />
                    )}
                    <ValueIcon icon={item.icon} />
                  </div>

                  {/* Equal-height editorial card */}
                  <article
                    className={`relative flex h-full w-full flex-1 flex-col overflow-hidden rounded-[4px] border bg-[#080132] p-6 text-left transition-all duration-300 sm:p-7 ${
                      isActive
                        ? "-translate-y-1 border-[#FF8E01] shadow-xl shadow-[#080132]/35"
                        : "border-[#080132] shadow-lg shadow-[#080132]/20 hover:-translate-y-1 hover:border-[#FF8E01]/75"
                    }`}
                  >
                    {/* Top 4px color accent strip */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 transition-colors duration-300 ${
                        isActive || isAmber ? "bg-[#FF8E01]" : "bg-[#F5F1E8]/30"
                      }`}
                    />

                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FF8E01]">
                        Pillar {item.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-3xl font-bold leading-none text-white/10 transition-colors duration-300 group-hover:text-[#FF8E01]/35"
                      >
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#F5F1E8]/80">
                      {item.description}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
