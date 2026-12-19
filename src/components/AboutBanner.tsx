"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AboutBackdropCanvas } from "./AboutBackdropCanvas";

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

interface StoryMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
  ringPercent: number;
  offsetClass: string;
  bobDelay: string;
}

const STORY_METRICS: readonly StoryMetric[] = [
  {
    id: "clients",
    target: 350,
    suffix: "+",
    label: "Satisfied Clients",
    sublabel: "Startups & enterprises worldwide",
    ringPercent: 94,
    offsetClass: "lg:translate-x-0",
    bobDelay: "0s",
  },
  {
    id: "retention",
    target: 90,
    suffix: "%",
    label: "Client Retention",
    sublabel: "Long-term engineering partnerships",
    ringPercent: 90,
    offsetClass: "lg:translate-x-8",
    bobDelay: "0.9s",
  },
  {
    id: "countries",
    target: 7,
    suffix: "",
    label: "Countries Served",
    sublabel: "India, Canada, Singapore, Germany & more",
    ringPercent: 86,
    offsetClass: "lg:translate-x-2",
    bobDelay: "1.8s",
  },
] as const;

function AnimatedMetricsShowcase() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_METRICS.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const effectiveProgress = prefersReducedMotion ? 1 : progress;
  const radius = 26;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative flex w-full max-w-[460px] flex-col gap-5 py-2">
      {/* Ambient pulsing glow behind the animated metrics */}
      <div
        aria-hidden="true"
        className="bowl-glow-breathe pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,rgba(255,142,1,0.04)_58%,transparent_76%)] blur-2xl"
      />

      {STORY_METRICS.map((metric, idx) => {
        const displayValue = Math.round(metric.target * effectiveProgress);
        const strokeOffset =
          circumference * (1 - (metric.ringPercent / 100) * effectiveProgress);
        const isHighlighted = activeIndex === idx;

        return (
          <div
            key={metric.id}
            onMouseEnter={() => setActiveIndex(idx)}
            className={`about-node-bob group relative flex items-center gap-5 overflow-hidden rounded-[4px] border px-5 py-4 backdrop-blur-md transition-all duration-500 ${metric.offsetClass} ${
              isHighlighted
                ? "border-[#FF8E01]/75 bg-[#0e0448]/85 shadow-[0_14px_38px_rgba(255,142,1,0.18)] scale-[1.02]"
                : "border-white/15 bg-[#080132]/75 shadow-xl shadow-black/30 hover:border-[#FF8E01]/55"
            }`}
            style={{ animationDelay: metric.bobDelay }}
          >
            {/* Periodic glossy sheen on highlighted metric */}
            {isHighlighted && (
              <div
                aria-hidden="true"
                className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01]/15 to-transparent"
              />
            )}

            {/* Animated circular radial progress gauge */}
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 64 64"
                aria-hidden="true"
                className="h-full w-full -rotate-90"
              >
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="none"
                  stroke="rgba(245, 241, 232, 0.14)"
                  strokeWidth="3.5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="none"
                  stroke="#FF8E01"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                />
              </svg>
              <span
                aria-hidden="true"
                className={`absolute h-2 w-2 rounded-full transition-transform duration-300 ${
                  isHighlighted
                    ? "scale-125 bg-[#FF8E01] shadow-[0_0_10px_rgba(255,142,1,0.9)]"
                    : "bg-[#F5F1E8]/70"
                }`}
              />
            </div>

            {/* Metric counter & label */}
            <div className="relative z-10 min-w-0 flex-1">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold leading-none text-[#FF8E01] sm:text-4xl">
                  {displayValue}
                  {metric.suffix}
                </span>
                <span className="font-display text-lg font-bold text-white sm:text-xl">
                  {metric.label}
                </span>
              </div>
              <p className="mt-1 font-sans text-xs text-[#F5F1E8]/75 sm:text-sm">
                {metric.sublabel}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AboutBanner() {
  return (
    <section
      aria-labelledby="about-banner-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-6 pb-10 pt-12 text-white sm:px-10 sm:pb-12 sm:pt-16 lg:pb-14 lg:pt-20"
    >
      {/* Fluid harmonic silk wave backdrop canvas */}
      <AboutBackdropCanvas />

      <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: About Yaa Creations narrative */}
        <div className="lg:col-span-6">
          <div className="hero-animate-enter inline-flex items-center gap-2 rounded-[4px] border border-[#FF8E01]/45 bg-[#FF8E01]/10 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FF8E01] backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF8E01]" />
            Our Story
          </div>

          <h1
            id="about-banner-heading"
            className="hero-animate-enter mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: "90ms" }}
          >
            Engineering Software That{" "}
            <span className="text-[#FF8E01]">Makes IT Happen</span>
          </h1>

          <p
            className="hero-animate-enter mt-5 max-w-xl font-sans text-sm leading-relaxed text-[#F5F1E8]/80 sm:text-base lg:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            Yaa Creations helps startups and enterprises transform bold ideas
            into reliable web platforms, mobile apps, and cloud-native systems
            crafted for lasting impact.
          </p>
        </div>

        {/* Right column: Animated Story Metrics Showcase */}
        <div
          className="hero-animate-enter relative flex items-center justify-center lg:col-span-6"
          style={{ animationDelay: "200ms" }}
        >
          <AnimatedMetricsShowcase />
        </div>
      </div>
    </section>
  );
}
