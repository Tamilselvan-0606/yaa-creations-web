"use client";

import Link from "next/link";
import { TiltCard } from "./TiltCard";
import { useInView } from "./useInView";

const MODELS = [
  {
    name: "Fixed-scope project",
    bestFor: "Best for MVPs, websites and well-defined builds",
    body: "Agree the scope, timeline and price up front, then track progress through milestone demos.",
    features: ["Fixed price & timeline", "Milestone-based payments", "Detailed scope document", "Warranty support after launch"],
    featured: false,
  },
  {
    name: "Dedicated team",
    bestFor: "Best for long-term products and platforms",
    body: "A full-time squad of engineers, designers and QA working only on your product, under your priorities.",
    features: ["Hand-picked team members", "Monthly billing", "You set the roadmap", "Scale up or down any month"],
    featured: true,
  },
  {
    name: "Time & materials",
    bestFor: "Best for evolving scope and R&D",
    body: "Pay for the time actually spent, with the freedom to change direction as you learn.",
    features: ["Flexible scope", "Weekly timesheets & reports", "Start within days", "No long-term lock-in"],
    featured: false,
  },
] as const;

export function ServicesEngagementSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.15);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-engagement-heading"
      className="relative isolate w-full overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Engagement models
          </p>
          <h2
            id="services-engagement-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Work with us <span className="text-[#FF8E01]">the way that suits you.</span>
          </h2>
          <p
            className={`mt-4 text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Three flexible ways to engage, each with transparent reporting and a single
            point of contact.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3" style={{ perspective: "1400px" }}>
          {MODELS.map((model, idx) => (
            <div
              key={model.name}
              style={{ transitionDelay: inView ? `${200 + idx * 140}ms` : "0ms" }}
              className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                inView ? "translate-y-0 opacity-100 [transform:rotateX(0deg)]" : "translate-y-16 opacity-0 [transform:rotateX(18deg)]"
              } ${model.featured ? "lg:scale-[1.03]" : ""}`}
            >
              <TiltCard
                max={6}
                className={`flex h-full flex-col rounded-[6px] p-8 ${
                  model.featured
                    ? "bg-[#080132] text-white shadow-[0_30px_70px_rgba(8,1,50,0.35)]"
                    : "border border-[#080132]/10 bg-[#F5F1E8]/60 text-[#080132] hover:border-[#FF8E01]/50"
                }`}
              >
                {model.featured && (
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[3px] overflow-hidden rounded-t-[6px] bg-white/10">
                    <span className="logo-sheen-sweep block h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
                  </span>
                )}
                <span className={`font-display text-5xl font-bold ${model.featured ? "text-[#FF8E01]" : "text-[#080132]/15"}`}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-2xl sm:text-[1.75rem]">{model.name}</h3>
                <p className={`mt-1 text-xs font-semibold uppercase tracking-[0.14em] ${model.featured ? "text-[#FF8E01]" : "text-[#f5447e]"}`}>
                  {model.bestFor}
                </p>
                <p className={`mt-4 text-sm leading-relaxed ${model.featured ? "text-slate-300/90" : "text-[#080132]/70"}`}>
                  {model.body}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {model.features.map((feature, fIdx) => (
                    <li
                      key={feature}
                      style={{ transitionDelay: inView ? `${700 + idx * 140 + fIdx * 90}ms` : "0ms" }}
                      className={`flex items-center gap-3 text-sm transition-all duration-500 ${
                        inView ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
                      }`}
                    >
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${model.featured ? "bg-[#FF8E01] text-[#080132]" : "bg-[#080132] text-white"}`}>
                        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m3.5 8.5 3 3 6-7" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`relative mt-8 inline-flex h-12 items-center justify-center overflow-hidden rounded-[4px] px-6 font-display text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
                    model.featured
                      ? "bg-[#FF8E01] text-[#080132] shadow-lg shadow-[#FF8E01]/25 hover:brightness-110"
                      : "border border-[#080132]/20 text-[#080132] hover:border-[#080132] hover:bg-[#080132] hover:text-white"
                  }`}
                >
                  Get a proposal
                </Link>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
