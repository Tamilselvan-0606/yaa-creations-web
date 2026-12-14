"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ServicesBackdropCanvas } from "./ServicesBackdropCanvas";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const ENGINEERING_LAYERS = [
  {
    step: "01",
    href: "#custom-software",
    name: "Custom Software Development",
    detail: "Tailored enterprise systems, ERP & workflow software built to fit",
  },
  {
    step: "02",
    href: "#web-development",
    name: "Web Development",
    detail: "Fast, responsive web apps, SaaS platforms & modern APIs",
  },
  {
    step: "03",
    href: "#mobile-app",
    name: "Mobile App Development",
    detail: "Native and cross-platform iOS & Android experiences",
  },
  {
    step: "04",
    href: "#ai-ml",
    name: "AI & ML Development",
    detail: "Predictive models, intelligent automation & custom AI workflows",
  },
  {
    step: "05",
    href: "#maintenance-support",
    name: "Maintenance & Support",
    detail: "24/7 monitoring, performance tuning & ongoing platform care",
  },
] as const;

export function ServicesBanner() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [activeLayer, setActiveLayer] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % ENGINEERING_LAYERS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  return (
    <section
      aria-labelledby="services-banner-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative isolate w-full overflow-hidden bg-[#080132] px-6 py-16 text-white sm:px-10 sm:py-20 lg:py-24"
    >
      {/* Animated circuit telemetry & perspective wave backdrop */}
      <ServicesBackdropCanvas />

      <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Headline, overview, and CTA actions */}
        <div className="lg:col-span-6">
          <div className="hero-animate-enter inline-flex items-center gap-2 rounded-[4px] border border-[#FF8E01]/45 bg-[#FF8E01]/10 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FF8E01] backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF8E01]" />
            Our Expertise
          </div>

          <h1
            id="services-banner-heading"
            className="hero-animate-enter mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: "90ms" }}
          >
            Full-Stack Software{" "}
            <span className="text-[#FF8E01]">Engineering</span> Built to Scale
          </h1>

          <p
            className="hero-animate-enter mt-5 max-w-xl font-sans text-sm leading-relaxed text-[#F5F1E8]/80 sm:text-base lg:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            From custom web platforms and mobile applications to AI consulting,
            cloud infrastructure, and IT modernization—we turn complex goals
            into dependable digital systems.
          </p>

          <div
            className="hero-animate-enter mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "280ms" }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[4px] border border-[#FF8E01] bg-[#FF8E01] px-6 py-3 font-display text-sm font-bold tracking-wide text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-colors duration-200 hover:bg-[#ff9e22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8E01] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080132] sm:text-base"
            >
              Start a Project
            </Link>
            <Link
              href="#services-catalog"
              className="inline-flex items-center justify-center rounded-[4px] border border-[#FF8E01]/70 bg-transparent px-6 py-3 font-display text-sm font-bold tracking-wide text-[#F5F1E8] transition-colors duration-200 hover:bg-[#FF8E01]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8E01] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080132] sm:text-base"
            >
              Explore Capabilities
            </Link>
          </div>
        </div>

        {/* Right column: Animated 5-Layer Modern Software Stack */}
        <div
          className="hero-animate-enter relative lg:col-span-6"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative mx-auto max-w-[490px] space-y-3">
            {/* Vertical glowing pipeline rail linking all 5 layers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-7 top-6 w-[2px] bg-white/10"
            >
              <div
                className="w-full bg-gradient-to-b from-[#FF8E01] to-[#F5F1E8] transition-all duration-500"
                style={{
                  height: `${((activeLayer + 1) / ENGINEERING_LAYERS.length) * 100}%`,
                }}
              />
            </div>

            {ENGINEERING_LAYERS.map((layer, idx) => {
              const isActive = activeLayer === idx;

              return (
                <a
                  key={layer.step}
                  href={layer.href}
                  onMouseEnter={() => setActiveLayer(idx)}
                  className={`relative flex items-center gap-4 overflow-hidden rounded-[4px] border px-5 py-3.5 backdrop-blur-md transition-all duration-300 ${
                    isActive
                      ? "translate-x-1.5 border-[#FF8E01] bg-[#0e044a]/90 shadow-lg shadow-[#FF8E01]/15"
                      : "border-white/12 bg-[#080132]/80 hover:border-[#FF8E01]/55"
                  }`}
                >
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01]/15 to-transparent"
                    />
                  )}

                  {/* Step node indicator sitting on the pipeline rail */}
                  <span
                    className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-[#FF8E01] bg-[#FF8E01] text-[#080132] shadow-[0_0_12px_rgba(255,142,1,0.85)]"
                        : "border-white/25 bg-[#080132] text-[#F5F1E8]/70"
                    }`}
                  >
                    {idx + 1}
                  </span>

                  <div className="relative z-10 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2
                        className={`font-display text-base font-bold tracking-tight sm:text-lg ${
                          isActive ? "text-[#FF8E01]" : "text-white"
                        }`}
                      >
                        {layer.name}
                      </h2>
                      <span className="font-sans text-[11px] font-semibold text-[#F5F1E8]/55">
                        Layer {layer.step}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 font-sans text-xs transition-colors duration-300 ${
                        isActive ? "text-[#F5F1E8]/90" : "text-[#F5F1E8]/65"
                      }`}
                    >
                      {layer.detail}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
