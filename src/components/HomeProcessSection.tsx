"use client";

import Link from "next/link";
import { useInView } from "./useInView";
import { useScrollProgress } from "./useScrollProgress";

const STEPS = [
  {
    title: "Discovery & Consultation",
    body: "We learn your goals, users and constraints, and agree on what success looks like.",
  },
  {
    title: "Requirement Analysis",
    body: "Features, integrations and priorities are mapped into a clear scope and roadmap.",
  },
  {
    title: "UI/UX Design",
    body: "Wireframes and interactive prototypes are tested with users before development starts.",
  },
  {
    title: "Development & Engineering",
    body: "Agile sprints with regular demos, so you see working software early and often.",
  },
  {
    title: "Testing & Quality Assurance",
    body: "Functional, performance and security testing on every release candidate.",
  },
  {
    title: "Deployment",
    body: "Launch to the cloud or on-premise with monitoring in place and a rollback ready.",
  },
  {
    title: "Maintenance & Continuous Improvement",
    body: "Ongoing support, updates and measured improvements long after go-live.",
  },
] as const;

export function HomeProcessSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.1);
  // Fill the timeline in step with scroll position.
  const [trackRef, progress] = useScrollProgress<HTMLOListElement>(0.6);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-process-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-16 text-white sm:px-8 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute left-1/2 top-0 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,142,1,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1060px]">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#FF8E01] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            How we work
          </p>
          <h2
            id="home-process-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            From vision to launch.{" "}
            <span className="hero-text-shimmer">We make it happen.</span>
          </h2>
          <p
            className={`mt-4 text-sm leading-relaxed text-slate-300/85 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Seven clear stages, with demos and decisions along the way, so you always
            know where your project stands.
          </p>
        </div>

        <ol ref={trackRef} className="relative mt-14 sm:mt-16">
          {/* Track + scroll-linked fill */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-6 top-0 w-[2px] bg-white/10 lg:left-1/2 lg:-translate-x-1/2"
          />
          <span
            aria-hidden="true"
            className="absolute left-6 top-0 w-[2px] origin-top bg-gradient-to-b from-[#FF8E01] to-[#f5447e] shadow-[0_0_12px_rgba(255,142,1,0.7)] lg:left-1/2 lg:-translate-x-1/2"
            style={{ height: `${progress * 100}%` }}
          />

          {STEPS.map((step, idx) => {
            const reached = progress >= (idx + 0.35) / STEPS.length;
            const isRight = idx % 2 === 1;
            return (
              <li
                key={step.title}
                className="relative grid grid-cols-[3rem_1fr] gap-4 pb-10 last:pb-0 lg:grid-cols-[1fr_4rem_1fr] lg:gap-0 lg:pb-12"
              >
                {/* Node */}
                <div className="relative z-10 flex justify-center lg:col-start-2 lg:row-start-1">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-lg font-bold transition-all duration-500 ${
                      reached
                        ? "scale-100 border-[#FF8E01] bg-[#FF8E01] text-[#080132] shadow-[0_0_24px_rgba(255,142,1,0.55)]"
                        : "scale-90 border-white/20 bg-[#080132] text-white/50"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Card */}
                <div
                  className={`lg:row-start-1 ${
                    isRight ? "lg:col-start-3 lg:pl-8" : "lg:col-start-1 lg:pr-8 lg:text-right"
                  }`}
                >
                  <div
                    className={`group rounded-[4px] border p-5 transition-all duration-700 sm:p-6 ${
                      reached
                        ? "translate-x-0 border-white/15 bg-white/[0.05] opacity-100"
                        : `border-white/5 bg-transparent opacity-30 ${isRight ? "lg:translate-x-8" : "lg:-translate-x-8"} translate-x-4`
                    } hover:border-[#FF8E01]/50 hover:bg-white/[0.08]`}
                  >
                    <h3 className="text-xl text-white sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                      {step.body}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div
          className={`mt-14 text-center transition-all duration-700 ${
            progress > 0.8 ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <Link
            href="/contact"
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
