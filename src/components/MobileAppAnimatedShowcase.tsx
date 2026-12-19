"use client";

import { useEffect, useState } from "react";

const PHONE_SCREENS = [
  {
    id: "analytics",
    badge: "Live Telemetry",
    metric: "99.98%",
    sub: "Crash-Free Sessions",
    accent: "from-[#FF8E01] to-[#f5447e]",
    bars: [42, 68, 54, 88, 76, 96],
  },
  {
    id: "security",
    badge: "Biometric Vault",
    metric: "AES-256",
    sub: "FaceID & Token Auth",
    accent: "from-[#f5447e] to-[#7c3aed]",
    bars: [60, 82, 74, 92, 85, 98],
  },
  {
    id: "sync",
    badge: "Offline-First",
    metric: "14 ms",
    sub: "Real-Time Edge Sync",
    accent: "from-[#FF8E01] to-[#fbbf24]",
    bars: [50, 72, 90, 66, 94, 84],
  },
] as const;

const CONNECTION_PATHS = [
  { d: "M 240 160 C 165 135, 130 75, 76 72", dur: "2.3s", color: "#FF8E01" },
  { d: "M 240 160 C 165 185, 130 245, 78 248", dur: "2.7s", color: "#f5447e" },
  { d: "M 240 160 C 315 135, 350 75, 404 72", dur: "2.5s", color: "#FF8E01" },
  { d: "M 240 160 C 315 185, 350 245, 402 248", dur: "2.1s", color: "#f5447e" },
] as const;

/**
 * Rich animated mobile app UI & ecosystem showcase for Mobile App Development.
 */
export function MobileAppAnimatedShowcase() {
  const [screenIdx, setScreenIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setScreenIdx((prev) => (prev + 1) % PHONE_SCREENS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const current = PHONE_SCREENS[screenIdx];

  return (
    <div
      role="img"
      aria-label="Animated mobile application showcase featuring live telemetry, biometric security, offline sync, iOS, and Android capabilities"
      className="relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#060028]"
    >
      {/* Ambient aura, spinning orbital rings & radar ripple */}
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.34)_0%,rgba(245,68,126,0.18)_50%,transparent_75%)] blur-2xl sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="about-orbit-spin pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#FF8E01]/35 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="about-orbit-reverse pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f5447e]/25 sm:h-56 sm:w-56"
      />
      <div
        aria-hidden="true"
        className="about-core-ripple pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF8E01]/45"
      />

      {/* Animated SVG connection beams & traveling signal packets */}
      <svg
        viewBox="0 0 480 320"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {CONNECTION_PATHS.map((beam, idx) => (
          <g key={`conn-${idx}`}>
            <path
              d={beam.d}
              fill="none"
              stroke={beam.color}
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              className="about-beam-flow"
            />
            <circle r="3.2" fill={beam.color}>
              <animateMotion
                dur={beam.dur}
                repeatCount="indefinite"
                path={beam.d}
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* Top-Left Floating Card: iOS / Swift */}
      <div
        style={{ animationDelay: "0s" }}
        className="about-node-bob absolute left-3 top-4 z-10 hidden items-center gap-2.5 rounded-lg border border-[#FF8E01]/45 bg-[#0e044a]/90 px-3 py-2 shadow-xl backdrop-blur-md min-[420px]:flex sm:left-5 sm:top-6 sm:px-3.5 sm:py-2.5"
      >
        <span className="service-dot-pulse h-2 w-2 shrink-0 rounded-full bg-[#FF8E01]" />
        <div className="leading-tight">
          <p className="font-sans text-[10px] font-bold text-white sm:text-xs">
            iOS / Swift
          </p>
          <p className="font-sans text-[9px] text-[#F5F1E8]/65">
            Native Smooth UI
          </p>
        </div>
      </div>

      {/* Bottom-Left Floating Card: Biometric Auth */}
      <div
        style={{ animationDelay: "0.8s" }}
        className="about-node-bob absolute bottom-4 left-3 z-10 hidden items-center gap-2.5 rounded-lg border border-[#f5447e]/50 bg-[#0e044a]/90 px-3 py-2 shadow-xl backdrop-blur-md min-[420px]:flex sm:bottom-6 sm:left-5 sm:px-3.5 sm:py-2.5"
      >
        <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#f5447e]" />
        <div className="leading-tight">
          <p className="font-sans text-[10px] font-bold text-white sm:text-xs">
            Biometric Vault
          </p>
          <p className="font-sans text-[9px] text-[#F5F1E8]/65">
            FaceID &amp; Encrypted
          </p>
        </div>
      </div>

      {/* Top-Right Floating Card: Android / Kotlin */}
      <div
        style={{ animationDelay: "0.4s" }}
        className="about-node-bob absolute right-3 top-4 z-10 hidden items-center gap-2.5 rounded-lg border border-[#FF8E01]/45 bg-[#0e044a]/90 px-3 py-2 shadow-xl backdrop-blur-md min-[420px]:flex sm:right-5 sm:top-6 sm:px-3.5 sm:py-2.5"
      >
        <span
          style={{ animationDelay: "400ms" }}
          className="service-dot-pulse h-2 w-2 shrink-0 rounded-full bg-[#FF8E01]"
        />
        <div className="leading-tight">
          <p className="font-sans text-[10px] font-bold text-white sm:text-xs">
            Android / Kotlin
          </p>
          <p className="font-sans text-[9px] text-[#F5F1E8]/65">
            Play Store Ready
          </p>
        </div>
      </div>

      {/* Bottom-Right Floating Card: Cloud Sync Equalizer */}
      <div
        style={{ animationDelay: "1.2s" }}
        className="about-node-bob absolute bottom-4 right-3 z-10 hidden items-center gap-2.5 rounded-lg border border-[#FF8E01]/45 bg-[#0e044a]/90 px-3 py-2 shadow-xl backdrop-blur-md min-[420px]:flex sm:bottom-6 sm:right-5 sm:px-3.5 sm:py-2.5"
      >
        <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
          {[0, 1, 2, 3].map((bar) => (
            <span
              key={bar}
              style={{ animationDelay: `${bar * 170}ms` }}
              className={`gallery-bar-bounce block h-full w-1 rounded-full ${
                bar % 2 === 0 ? "bg-[#FF8E01]" : "bg-[#f5447e]"
              }`}
            />
          ))}
        </div>
        <div className="leading-tight">
          <p className="font-sans text-[10px] font-bold text-white sm:text-xs">
            Cloud Sync
          </p>
          <p className="font-sans text-[9px] text-[#F5F1E8]/65">
            Offline-First Data
          </p>
        </div>
      </div>

      {/* Center Sleek Floating Smartphone Mockup */}
      <div className="about-float-card relative z-20 flex h-[86%] w-[144px] flex-col justify-between overflow-hidden rounded-[22px] border-2 border-[#FF8E01]/85 bg-gradient-to-b from-[#130656] to-[#07012c] p-2.5 shadow-[0_0_40px_rgba(255,142,1,0.3),0_20px_45px_rgba(0,0,0,0.65)] sm:w-[172px] sm:p-3">
        {/* Glass sheen sweep across phone */}
        <div
          aria-hidden="true"
          className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Dynamic Island */}
        <div className="mx-auto flex h-3 w-14 items-center justify-end rounded-full bg-[#040018] px-1.5 sm:h-3.5 sm:w-16">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF8E01]" />
        </div>

        {/* Cycling App Screen Content */}
        <div
          key={current.id}
          className="hero-animate-enter my-auto flex flex-col gap-2 py-1"
        >
          {/* Gradient Hero Widget Card */}
          <div
            className={`rounded-xl bg-gradient-to-br ${current.accent} p-2.5 text-[#080132] shadow-md sm:p-3`}
          >
            <p className="font-sans text-[8px] font-bold uppercase tracking-wider opacity-85 sm:text-[9px]">
              {current.badge}
            </p>
            <p className="mt-0.5 font-display text-lg font-bold leading-none sm:text-xl">
              {current.metric}
            </p>
            <p className="mt-1 font-sans text-[8px] font-semibold opacity-85 sm:text-[9px]">
              {current.sub}
            </p>
          </div>

          {/* Live Animated Telemetry Bars Card */}
          <div className="rounded-xl border border-white/10 bg-[#0b023d]/90 p-2 sm:p-2.5">
            <div className="flex items-center justify-between text-[8px] text-[#F5F1E8]/70 sm:text-[9px]">
              <span className="font-semibold">App Activity</span>
              <span className="font-bold text-[#FF8E01]">Live</span>
            </div>
            <div className="mt-2 flex h-10 items-end justify-between gap-1 sm:h-12">
              {current.bars.map((pct, idx) => (
                <span
                  key={`${current.id}-b-${idx}`}
                  style={{
                    height: `${pct}%`,
                    animationDelay: `${idx * 140}ms`,
                  }}
                  className={`gallery-bar-bounce w-full rounded-t-sm ${
                    idx % 2 === 0 ? "bg-[#FF8E01]" : "bg-[#f5447e]/85"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Compact Status Pills */}
          <div className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-[#0b023d]/80 px-2 py-1.5">
            <span className="flex items-center gap-1.5 font-sans text-[8px] font-semibold text-white sm:text-[9px]">
              <span className="service-dot-pulse h-1.5 w-1.5 rounded-full bg-[#FF8E01]" />
              Cross-Platform
            </span>
            <span className="rounded bg-[#FF8E01]/20 px-1.5 py-0.5 font-sans text-[7px] font-bold text-[#FF8E01] sm:text-[8px]">
              60 FPS
            </span>
          </div>
        </div>

        {/* Home Indicator + Screen Dots */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1">
            {PHONE_SCREENS.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === screenIdx ? "w-4 bg-[#FF8E01]" : "w-1 bg-white/30"
                }`}
              />
            ))}
          </div>
          <div className="h-1 w-12 rounded-full bg-white/35" />
        </div>
      </div>
    </div>
  );
}
