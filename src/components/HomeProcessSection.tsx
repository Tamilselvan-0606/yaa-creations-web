"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./useScrollProgress";

const STEPS = [
  {
    title: "Discovery & Consultation",
    body: "We learn your goals, users and constraints, and agree on what success looks like.",
    icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4",
  },
  {
    title: "Requirement Analysis",
    body: "Features, integrations and priorities are mapped into a clear scope and roadmap.",
    icon: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  },
  {
    title: "UI/UX Design",
    body: "Wireframes and interactive prototypes are tested with users before development starts.",
    icon: "M4 20 15.5 8.5l3 3L7 23H4v-3ZM14 10l3 3M17 7l2.5-2.5 3 3L20 10",
  },
  {
    title: "Development & Engineering",
    body: "Agile sprints with regular demos, so you see working software early and often.",
    icon: "m9 8-5 4 5 4M15 8l5 4-5 4M13.5 5l-3 14",
  },
  {
    title: "Testing & Quality Assurance",
    body: "Functional, performance and security testing on every release candidate.",
    icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3ZM9 12l2 2 4-4",
  },
  {
    title: "Deployment",
    body: "Launch to the cloud or on-premise with monitoring in place and a rollback ready.",
    icon: "M12 15V3M8 7l4-4 4 4M5 13v6h14v-6",
  },
  {
    title: "Maintenance & Continuous Improvement",
    body: "Ongoing support, updates and measured improvements long after go-live.",
    icon: "M20 8a8 8 0 0 0-14.5-2M4 4v4h4M4 16a8 8 0 0 0 14.5 2M20 20v-4h-4",
  },
] as const;

const COUNT = STEPS.length;
/** Vertical scroll distance (in vh) spent on each stage while pinned. */
const VH_PER_STEP = 55;

export function HomeProcessSection() {
  const reduceMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [shift, setShift] = useState(0);

  // Pinned horizontal scroll: vertical scroll through the tall section
  // drives a continuous stage index; the active card is kept centred.
  useEffect(() => {
    if (reduceMotion) return;
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const p = scrollable > 0 ? Math.min(Math.max(-rect.top / scrollable, 0), 1) : 0;

      const cards = track.children;
      const first = cards[0] as HTMLElement | undefined;
      const second = cards[1] as HTMLElement | undefined;
      if (!first || !second) return;
      const pitch = second.offsetLeft - first.offsetLeft;
      const continuous = p * (COUNT - 1);
      const center = first.offsetLeft + continuous * pitch + first.offsetWidth / 2;

      setProgress(p);
      setShift(viewport.clientWidth / 2 - center);
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reduceMotion]);

  const continuous = reduceMotion ? COUNT - 1 : progress * (COUNT - 1);
  const activeIndex = Math.round(continuous);
  const finished = reduceMotion || progress > 0.97;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-process-heading"
      className="relative w-full bg-[#080132] text-white"
      style={reduceMotion ? undefined : { height: `${100 + (COUNT - 1) * VH_PER_STEP}vh` }}
    >
      <div
        ref={viewportRef}
        className={`flex w-full flex-col justify-center overflow-hidden py-10 sm:py-16 ${
          reduceMotion ? "" : "sticky top-0 h-[100dvh]"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,142,1,0.14)_0%,transparent_70%)] blur-3xl"
        />

        {/* Header */}
        <div className="relative z-10 mx-auto w-full max-w-[1160px] px-4 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#FF8E01]">How we work</p>
              <h2
                id="home-process-heading"
                className="mt-3 text-3xl leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                From vision to launch. <span className="hero-text-shimmer">We make it happen.</span>
              </h2>
              <p className="mt-3 hidden text-sm leading-relaxed text-slate-300/85 sm:block sm:text-base">
                Seven clear stages, with demos and decisions along the way, so you always know
                where your project stands.
              </p>
            </div>

            {/* Big step counter */}
            <div className="flex items-end gap-2" aria-live="polite">
              <span className="relative block h-[4.5rem] overflow-hidden [perspective:600px]">
                <span
                  key={activeIndex}
                  className="news-flip-in block bg-gradient-to-br from-[#FF8E01] to-[#f5447e] bg-clip-text font-display text-7xl font-bold leading-none text-transparent"
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="mb-2 font-display text-2xl font-bold text-white/30">
                / {String(COUNT).padStart(2, "0")}
              </span>
              <span className="sr-only">Stage {activeIndex + 1}: {STEPS[activeIndex].title}</span>
            </div>
          </div>

          {/* Numbered progress rail */}
          <div className="relative mt-6 sm:mt-10" aria-hidden="true">
            <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white/10" />
            <span
              className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#FF8E01] to-[#f5447e] shadow-[0_0_10px_rgba(255,142,1,0.6)]"
              style={{ width: `${(continuous / (COUNT - 1)) * 100}%` }}
            />
            <div className="relative flex justify-between">
              {STEPS.map((step, idx) => {
                const reached = continuous >= idx - 0.5;
                const current = idx === activeIndex;
                return (
                  <span
                    key={step.title}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-all duration-500 ${
                      reached
                        ? "border-[#FF8E01] bg-[#FF8E01] text-[#080132]"
                        : "border-white/20 bg-[#080132] text-white/40"
                    } ${current ? "scale-125 shadow-[0_0_20px_rgba(255,142,1,0.6)]" : "scale-100"}`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Horizontal card track */}
        <ol
          ref={trackRef}
          className={`relative z-10 mt-8 flex gap-6 px-4 sm:mt-12 sm:px-8 ${
            reduceMotion ? "overflow-x-auto pb-4" : "w-max will-change-transform"
          }`}
          style={reduceMotion ? undefined : { transform: `translate3d(${shift}px, 0, 0)` }}
        >
          {STEPS.map((step, idx) => {
            const distance = Math.abs(continuous - idx);
            const isCurrent = idx === activeIndex;
            const revealed = continuous >= idx - 0.6;
            return (
              <li
                key={step.title}
                className="w-[78vw] max-w-[380px] shrink-0 transition-[opacity,transform,filter] duration-500 ease-out"
                style={{
                  opacity: revealed ? Math.max(0.35, 1 - distance * 0.35) : 0.12,
                  transform: `translateY(${revealed ? 0 : 24}px) scale(${isCurrent ? 1 : 0.92})`,
                  filter: isCurrent ? "none" : "saturate(0.6)",
                }}
              >
                <article
                  className={`relative h-full overflow-hidden rounded-[14px] border p-7 transition-colors duration-500 ${
                    isCurrent
                      ? "border-[#FF8E01]/60 bg-gradient-to-br from-white/[0.1] to-white/[0.03] shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
                      : "border-white/10 bg-white/[0.04]"
                  }`}
                >
                  {isCurrent && (
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10">
                      <span className="logo-sheen-sweep block h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-bold leading-none transition-colors duration-500 ${
                      isCurrent ? "text-[#FF8E01]/15" : "text-white/[0.05]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-[10px] transition-all duration-500 ${
                      isCurrent ? "rotate-0 bg-[#FF8E01] text-[#080132]" : "-rotate-6 bg-white/[0.08] text-[#FF8E01]"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={step.icon} />
                    </svg>
                  </span>
                  <p className="relative mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF8E01]">
                    Stage {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h3 className="relative mt-2 text-2xl leading-snug text-white">{step.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-slate-300/85">{step.body}</p>
                </article>
              </li>
            );
          })}
        </ol>

        {/* CTA appears at the end of the journey */}
        <div
          className={`relative z-10 mt-8 text-center transition-all duration-700 sm:mt-12 ${
            finished ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
          }`}
        >
          <Link
            href="/contact"
            tabIndex={finished ? undefined : -1}
            className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-8 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
          >
            <span
              aria-hidden="true"
              className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
            <span className="relative z-10">Start with discovery</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
