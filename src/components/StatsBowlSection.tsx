"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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

interface StatItem {
  id: string;
  target: number;
  decimals: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { id: "clients", target: 350, decimals: 0, suffix: "+", label: "satisfied clients" },
  { id: "retention", target: 90, decimals: 0, suffix: "%", label: "client retention rate" },
  { id: "rating", target: 4.97, decimals: 2, suffix: "", label: "average rating" },
  { id: "industries", target: 10, decimals: 0, suffix: "+", label: "major industry sectors served" },
];

function formatStatValue(value: number, decimals: number, suffix: string) {
  return `${decimals > 0 ? value.toFixed(decimals) : Math.round(value)}${suffix}`;
}

export function StatsBowlSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasEntered(true);
        observer.disconnect();

        if (prefersReducedMotion) {
          setProgress(1);
          return;
        }

        const duration = 1600;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setProgress(eased);

          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stats-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-4 pb-6 pt-16 sm:px-8 sm:pb-8 sm:pt-20"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] text-center">
        <h2
          id="stats-heading"
          className={`text-3xl tracking-tight transition-all duration-700 sm:text-4xl lg:text-[2.5rem] ${
            hasEntered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <span className="font-bold text-white">Don&apos;t take our </span>
          <span className="font-semibold text-slate-300/80">word for it.</span>
        </h2>

        {/* Luminous curved bowl container */}
        <div className="relative mx-auto mt-8 flex min-h-[230px] max-w-[1160px] items-center justify-center px-8 pb-20 pt-4 sm:min-h-[260px] sm:pb-24 sm:pt-6">
          {/* SVG glowing bowl surface + concentric animated rim arcs + travelling glow orb */}
          <svg
            viewBox="0 0 920 210"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <radialGradient id="bowlAmbientGlow" cx="50%" cy="82%" r="68%">
                <stop offset="0%" stopColor="rgba(255, 142, 1, 0.34)" />
                <stop offset="45%" stopColor="rgba(245, 68, 126, 0.22)" />
                <stop offset="100%" stopColor="rgba(8, 1, 50, 0)" />
              </radialGradient>
              <linearGradient id="rimStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(245, 68, 126, 0.05)" />
                <stop offset="22%" stopColor="rgba(245, 68, 126, 0.55)" />
                <stop offset="50%" stopColor="rgba(255, 142, 1, 1)" />
                <stop offset="78%" stopColor="rgba(245, 68, 126, 0.55)" />
                <stop offset="100%" stopColor="rgba(245, 68, 126, 0.05)" />
              </linearGradient>
              <radialGradient id="orbHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 1)" />
                <stop offset="35%" stopColor="rgba(255, 142, 1, 0.95)" />
                <stop offset="100%" stopColor="rgba(255, 142, 1, 0)" />
              </radialGradient>
              <filter id="bowlRimGlow" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Bowl interior ambient illumination */}
            <path
              d="M 40 20 Q 460 325 880 20 Z"
              fill="url(#bowlAmbientGlow)"
              className="bowl-glow-breathe"
            />

            {/* Outer dashed animated ring */}
            <path
              d="M 10 28 Q 460 355 910 28"
              fill="none"
              stroke="rgba(245, 68, 126, 0.36)"
              strokeWidth="1.4"
              strokeDasharray="8 16"
              className="network-signal-flow"
            />

            {/* Main glowing rim */}
            <path
              id="bowl-main-rim"
              d="M 40 20 Q 460 325 880 20"
              fill="none"
              stroke="url(#rimStroke)"
              strokeWidth="2.5"
              filter="url(#bowlRimGlow)"
            />

            {/* Bright animated light sweep gliding along the rim */}
            <path
              d="M 40 20 Q 460 325 880 20"
              fill="none"
              stroke="#FF8E01"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="160 920"
              filter="url(#bowlRimGlow)"
              className="bowl-rim-sweep"
            />

            {/* Glowing comet orb gliding smoothly along the rim */}
            {!prefersReducedMotion && (
              <g>
                <circle r="18" fill="url(#orbHalo)">
                  <animateMotion dur="4.2s" repeatCount="indefinite">
                    <mpath href="#bowl-main-rim" />
                  </animateMotion>
                </circle>
                <circle r="4.5" fill="#FFFFFF">
                  <animateMotion dur="4.2s" repeatCount="indefinite">
                    <mpath href="#bowl-main-rim" />
                  </animateMotion>
                </circle>
              </g>
            )}

            {/* Inner accent ring */}
            <path
              d="M 78 14 Q 460 292 842 14"
              fill="none"
              stroke="rgba(255, 142, 1, 0.32)"
              strokeWidth="1.2"
              strokeDasharray="6 18"
              className="network-signal-flow"
              style={{ animationDirection: "reverse" }}
            />
          </svg>

          {/* Animated metrics row */}
          <div className="relative z-10 grid w-full max-w-[920px] grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-10 lg:gap-12">
            {STATS.map((stat, idx) => (
              <div
                key={stat.id}
                style={{ transitionDelay: `${idx * 140}ms` }}
                className={`group flex flex-col items-center transition-all duration-700 ${
                  hasEntered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <span className="text-4xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:scale-105 sm:text-[2.75rem]">
                  {formatStatValue(stat.target * progress, stat.decimals, stat.suffix)}
                </span>
                <span className="mt-2 text-xs font-normal tracking-wide text-slate-200/85 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
