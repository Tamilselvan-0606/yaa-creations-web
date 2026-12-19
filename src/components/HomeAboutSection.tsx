"use client";

import Image from "next/image";
import Link from "next/link";
import { useInView } from "./useInView";
import { usePrefersReducedMotion, useScrollProgress } from "./useScrollProgress";

const PILLARS = [
  {
    id: "who",
    title: "Who we are",
    body: "Founded in 2019, YAA Creations is a technology partner with offices in Chennai and a development centre in Rasipuram, serving clients across India, Singapore and Canada.",
  },
  {
    id: "approach",
    title: "Our approach",
    body: "We understand your business first, design with your users, then build, launch and keep improving, so every release moves a real outcome forward.",
  },
] as const;

const HIGHLIGHTS = [
  "Strategic technology partnership",
  "Deep industry understanding",
  "Innovative problem-solving",
  "Continuous evolution",
] as const;

interface CapabilityItem {
  id: string;
  label: string;
  icon:
  | "apps"
  | "support"
  | "security"
  | "cloud"
  | "shield"
  | "analytics"
  | "lowcode";
}

const CAPABILITIES: CapabilityItem[] = [
  { id: "apps", label: "Custom web & mobile engineering", icon: "apps" },
  { id: "support", label: "Dedicated support & maintenance", icon: "support" },
  { id: "security", label: "Cloud & endpoint security", icon: "security" },
  { id: "cloud", label: "IT operations & DevOps", icon: "cloud" },
  { id: "shield", label: "Compliance & risk governance", icon: "shield" },
  { id: "analytics", label: "Data & AI analytics", icon: "analytics" },
  { id: "lowcode", label: "Rapid product prototyping", icon: "lowcode" },
];

function CapabilityLineIcon({
  icon,
  className,
}: {
  icon: CapabilityItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "apps":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect x="6" y="4" width="16" height="20" rx="2" />
          <circle cx="14" cy="11" r="2.5" />
          <path d="M10 18.5c1-2 7-2 8 0" />
        </svg>
      );
    case "support":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M6 15v-2a8 8 0 0 1 16 0v2" />
          <rect x="4" y="14" width="4" height="6" rx="1.5" />
          <rect x="20" y="14" width="4" height="6" rx="1.5" />
          <path d="M20 20v1.5a2.5 2.5 0 0 1-2.5 2.5H14" />
        </svg>
      );
    case "security":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect x="3" y="5" width="18" height="13" rx="2" />
          <path d="M8 22h8M12 18v4" />
          <rect x="19" y="11" width="6" height="11" rx="1.2" />
        </svg>
      );
    case "cloud":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect x="4" y="5" width="18" height="5" rx="1.2" />
          <rect x="4" y="12" width="18" height="5" rx="1.2" />
          <path d="M7 7.5h2M7 14.5h2" />
          <circle cx="20.5" cy="19.5" r="4.5" />
          <path d="M18.5 19.5h4" />
        </svg>
      );
    case "shield":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M14 3 5.5 6.5v6.8c0 5.4 3.6 10.3 8.5 11.7 4.9-1.4 8.5-6.3 8.5-11.7V6.5L14 3Z" />
          <circle cx="14" cy="13" r="2.2" />
          <path d="M14 15.2V18" />
        </svg>
      );
    case "analytics":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <circle cx="14" cy="14" r="9.5" />
          <path d="M14 4.5V14l6.5 6.5" />
          <path d="M14 14 7.5 19" />
        </svg>
      );
    case "lowcode":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect x="4" y="5" width="20" height="15" rx="2" />
          <path d="M4 9.5h20" />
          <path d="m10 14-2 2 2 2M18 14l2 2-2 2M15 13l-2 6" />
        </svg>
      );
  }
}

export function HomeAboutSection() {
  const [introRef, inView] = useInView<HTMLDivElement>(0.15);
  // Collage parallax: 0 when it enters at the bottom of the screen, 1 when it leaves the top.
  const [collageRef, collageProgress] = useScrollProgress<HTMLDivElement>(1);
  // Capabilities panel: slides in when it scrolls into view.
  const [panelRef, panelIn] = useInView<HTMLDivElement>(0.2);
  const reduced = usePrefersReducedMotion();

  const drift = reduced ? 0 : collageProgress - 0.5; // -0.5 .. 0.5

  return (
    <section
      aria-labelledby="home-about-heading"
      className="relative w-full bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* ── Part 1: who we are ─────────────────────────────────────────── */}
      <div
        ref={introRef}
        className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16"
      >
        {/* Layered photo collage with scroll parallax */}
        <div
          ref={collageRef}
          className={`relative mx-auto w-full max-w-[540px] transition-all duration-1000 ease-out ${
            inView ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
          }`}
        >
          <div
            className="home-clip-reveal relative aspect-[4/3] w-[86%] overflow-hidden rounded-[4px] shadow-2xl shadow-[#080132]/20"
            data-in={inView}
          >
            <div
              className="absolute inset-0 will-change-transform"
              style={{ transform: `translateY(${drift * -28}px) scale(1.1)` }}
            >
              <Image
                src="/images/Yaa-Creations-600x450.jpeg"
                alt="The YAA Creations team at the Rasipuram development centre"
                fill
                sizes="(min-width: 1024px) 460px, 86vw"
                className="object-cover"
              />
            </div>
          </div>

          <div
            className={`absolute -bottom-10 right-0 w-[52%] transition-all delay-300 duration-1000 ease-out ${
              inView ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="will-change-transform"
              style={{ transform: `translateY(${drift * -70}px)` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border-4 border-white shadow-xl shadow-[#080132]/25">
                <Image
                  src="/images/gallery-img-2.jpeg"
                  alt="YAA Creations team celebrating in the office"
                  fill
                  sizes="(min-width: 1024px) 280px, 52vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Since 2019 badge, turns slightly as you scroll */}
          <div
            className={`absolute -left-3 top-6 transition-all delay-500 duration-700 sm:-left-6 ${
              inView ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <div
              className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#080132] text-center shadow-xl shadow-[#080132]/30 ring-4 ring-[#F5F1E8] sm:h-28 sm:w-28"
              style={{ transform: `translateY(${drift * 40}px) rotate(${drift * -16}deg)` }}
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F1E8]/80">
                Since
              </span>
              <span className="font-display text-3xl font-bold text-[#FF8E01] sm:text-4xl">
                2019
              </span>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="mt-8 lg:mt-0">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            About YAA Creations
          </p>
          <h2
            id="home-about-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.6rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Technology that turns{" "}
            <span className="relative inline-block text-[#FF8E01]">
              possibilities
              <span
                aria-hidden="true"
                className={`absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-[#FF8E01] to-[#f5447e] transition-transform delay-700 duration-700 ${
                  inView ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </span>{" "}
            into reality.
          </h2>
          <p
            className={`mt-5 max-w-xl text-sm leading-relaxed text-[#080132]/75 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            We partner with businesses to design, build and deliver intelligent
            digital solutions, from AI-powered platforms to custom enterprise
            software, mobile apps and cloud systems that are built to scale.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                style={{ transitionDelay: `${300 + idx * 150}ms` }}
                className={`group relative overflow-hidden rounded-[4px] border border-[#080132]/10 bg-white p-5 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:border-[#FF8E01]/60 hover:shadow-lg hover:shadow-[#080132]/10 ${
                  inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#FF8E01] transition-transform duration-500 group-hover:scale-x-100"
                />
                <h3 className="text-xl text-[#080132]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080132]/70">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((item, idx) => (
              <li
                key={item}
                style={{ transitionDelay: `${600 + idx * 90}ms` }}
                className={`flex items-center gap-3 text-sm font-medium text-[#080132]/85 transition-all duration-500 ${
                  inView ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF8E01]/15 text-[#FF8E01]">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div
            className={`mt-9 transition-all delay-700 duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <Link
              href="/about"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-[#080132] px-8 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#080132]/25 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              More about us
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Part 2: what we do ─────────────────────────────────────────── */}
      <div ref={panelRef} className="mx-auto mt-24 max-w-[1160px] sm:mt-32">
        <div className="relative flex flex-col lg:block">
          {/* Navy capabilities panel */}
          <div
            className={`relative overflow-hidden rounded-[4px] bg-[#080132] px-7 py-12 text-white shadow-2xl shadow-[#080132]/20 transition-all duration-1000 ease-out sm:px-12 sm:py-16 lg:w-[82%] lg:pr-44 ${
              panelIn ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.2)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative z-10">
              <h3
                className={`max-w-xl text-2xl font-bold leading-snug tracking-tight text-white transition-all delay-200 duration-700 sm:text-3xl lg:text-[2.125rem] ${
                  panelIn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                Enterprise software &amp; IT engineering for all your business
                needs.
              </h3>

              <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
                {CAPABILITIES.map((item, idx) => (
                  <li
                    key={item.id}
                    style={{ transitionDelay: panelIn ? `${400 + idx * 90}ms` : "0ms" }}
                    className={`group flex flex-col items-start transition-all duration-600 ${
                      panelIn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    <CapabilityLineIcon
                      icon={item.icon}
                      className="h-8 w-8 text-[#FF8E01] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                    />
                    <p className="mt-3 text-xs font-medium leading-relaxed text-[#F5F1E8]/90 sm:text-sm">
                      {item.label}
                    </p>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-11 transition-all delay-1000 duration-700 ${
                  panelIn ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <Link
                  href="/services"
                  className="inline-flex h-12 items-center justify-center rounded-[4px] bg-[#FF8E01] px-8 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>

          {/* Overlapping white brand card */}
          <div className="relative z-20 mt-6 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[330px] lg:-translate-y-1/2">
            <div
              className={`flex flex-col items-center justify-center rounded-[4px] border border-[#080132]/10 bg-white px-8 py-10 text-center shadow-2xl shadow-[#080132]/15 transition-all delay-500 duration-1000 ease-out hover:border-[#FF8E01]/55 lg:py-14 ${
                panelIn ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0"
              }`}
            >
              <Image
                src="/images/image.png"
                alt="Yaa Creations - We Make IT Happen"
                width={5288}
                height={1644}
                className="h-14 w-auto object-contain sm:h-16"
              />
              <p className="mt-5 font-display text-xl font-bold text-[#080132] sm:text-2xl">
                Take control of your IT.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
