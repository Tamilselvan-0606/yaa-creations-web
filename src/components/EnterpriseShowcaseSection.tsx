"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LightSectionBackdropCanvas } from "./LightSectionBackdropCanvas";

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

function CapabilityLineIcon({ icon }: { icon: CapabilityItem["icon"] }) {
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
          className="h-8 w-8 text-[#FF8E01]"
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
          className="h-8 w-8 text-[#FF8E01]"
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
          className="h-8 w-8 text-[#FF8E01]"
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
          className="h-8 w-8 text-[#FF8E01]"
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
          className="h-8 w-8 text-[#FF8E01]"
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
          className="h-8 w-8 text-[#FF8E01]"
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
          className="h-8 w-8 text-[#FF8E01]"
        >
          <rect x="4" y="5" width="20" height="15" rx="2" />
          <path d="M4 9.5h20" />
          <path d="m10 14-2 2 2 2M18 14l2 2-2 2M15 13l-2 6" />
        </svg>
      );
  }
}

export function EnterpriseShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasEntered(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="enterprise-showcase-heading"
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* High-contrast architectural blueprint circuit & rising square backdrop */}
      <LightSectionBackdropCanvas variant="blueprint" />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="relative flex flex-col lg:block">
          {/* Main #080132 enterprise container */}
          <div
            className={`relative overflow-hidden rounded-[4px] bg-[#080132] px-7 py-12 text-white shadow-2xl shadow-[#080132]/20 transition-all duration-700 sm:px-12 sm:py-16 lg:w-[82%] lg:pr-44 ${hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
          >
            {/* Animated top amber sheen + breathing warm corner glow inside panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10"
            >
              <div className="logo-sheen-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
            </div>
            <div
              aria-hidden="true"
              className="hero-pulse-glow pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative z-10">
              <h2
                id="enterprise-showcase-heading"
                className="max-w-xl text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl lg:text-[2.125rem]"
              >
                Enterprise software &amp; IT engineering for all your business
                needs.
              </h2>

              {/* 7-item capability grid matching 4 + 3 layout */}
              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
                {CAPABILITIES.map((item, idx) => (
                  <div
                    key={item.id}
                    style={{ transitionDelay: `${100 + idx * 60}ms` }}
                    className={`group flex flex-col items-start transition-all duration-500 ${hasEntered
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                      }`}
                  >
                    <div
                      style={{ animationDelay: `${idx * 350}ms` }}
                      className="about-node-bob transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                    >
                      <CapabilityLineIcon icon={item.icon} />
                    </div>
                    <p className="mt-3 text-xs font-medium leading-relaxed text-[#F5F1E8]/90 sm:text-sm">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-11">
                <Link
                  href="/services"
                  className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-8 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                >
                  <span
                    aria-hidden="true"
                    className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <span className="relative z-10">Explore Our Services</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Overlapping white Yaa Creations brand card */}
          <div
            className={`relative z-20 mt-6 transition-all duration-700 delay-200 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[330px] lg:-translate-y-1/2 ${hasEntered
              ? "translate-x-0 opacity-100"
              : "translate-x-6 opacity-0"
              }`}
          >
            <div className="about-float-card flex flex-col items-center justify-center rounded-[4px] border border-[#080132]/10 bg-white px-8 py-10 text-center shadow-2xl shadow-[#080132]/15 transition-colors duration-300 hover:border-[#FF8E01]/55 lg:py-14">
            <div className="group relative flex items-center justify-center py-2">
              <div
                aria-hidden="true"
                className="logo-aura-pulse pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.26)_0%,rgba(8,1,50,0.08)_52%,transparent_76%)] blur-xl"
              />
              <div className="logo-float-breathe relative overflow-hidden rounded-[4px] px-2 py-1 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="/images/image.png"
                  alt="Yaa Creations - We Make IT Happen"
                  width={5288}
                  height={1644}
                  className="relative h-14 w-auto object-contain sm:h-16"
                />
                <div
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />
              </div>
            </div>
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
