"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AiCapabilityScene, GENERATIVE_SCENE_MS } from "./AiCapabilityScene";
import { useInView } from "./useInView";

const AI_CAPABILITIES = [
  {
    title: "Generative AI Applications",
    body: "Content, copilots and assistants built on large language models and tuned to your domain.",
  },
  {
    title: "AI Chatbots & Virtual Assistants",
    body: "Conversational agents that answer customers, guide staff and hand off to people when needed.",
  },
  {
    title: "Retrieval-Augmented Generation",
    body: "AI that answers from your own documents and data, with sources, so responses stay grounded.",
  },
  {
    title: "Intelligent Document Processing",
    body: "Extract, classify and validate data from invoices, forms and records without manual entry.",
  },
  {
    title: "Predictive Analytics",
    body: "Forecast demand, risk and behaviour from historical data so decisions are made earlier.",
  },
  {
    title: "Workflow Automation",
    body: "Connect approvals, notifications and hand-offs into auditable flows that run on their own.",
  },
  {
    title: "Machine Learning Solutions",
    body: "Custom models for classification, recommendation, vision and NLP, trained and deployed for production.",
  },
  {
    title: "AI Integration",
    body: "Bring AI into the ERP, CRM and apps you already use through secure APIs and connectors.",
  },
] as const;

const CYCLE_MS = 2800;

/** The generative scene types out a full draft, so it stays on screen longer. */
function cycleMs(index: number) {
  return index === 0 ? GENERATIVE_SCENE_MS : CYCLE_MS;
}

export function HomeAiSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.2);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setTimeout(() => {
      setActive((current) => (current + 1) % AI_CAPABILITIES.length);
    }, cycleMs(active));
    return () => window.clearTimeout(id);
  }, [inView, paused, active]);

  const current = AI_CAPABILITIES[active];

  return (
    <section
      ref={sectionRef}
      id="ai"
      aria-labelledby="home-ai-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-16 text-white sm:px-8 sm:py-24"
    >
      {/* Ambient glows + grid */}
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.22)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.18)_0%,transparent_70%)] blur-3xl"
        style={{ animationDelay: "1.6s" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#FF8E01] transition-all duration-700 ${
                inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              Artificial intelligence
            </p>
            <h2
              id="home-ai-heading"
              className={`mt-3 text-3xl leading-tight tracking-tight transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <span className="text-white">Make your business </span>
              <span className="hero-text-shimmer">smarter with AI.</span>
            </h2>
          </div>
          <p
            className={`text-sm leading-relaxed text-slate-300/85 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Practical AI that works with your data, your systems and your people,
            designed for measurable results rather than experiments that never
            leave the lab.
          </p>
        </div>

        <div
          className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Capability list */}
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {AI_CAPABILITIES.map((cap, idx) => {
              const isActive = idx === active;
              return (
                <li
                  key={cap.title}
                  style={{ transitionDelay: inView ? `${200 + idx * 70}ms` : "0ms" }}
                  className={`transition-all duration-600 ${
                    inView ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(idx)}
                    onFocus={() => setActive(idx)}
                    aria-pressed={isActive}
                    className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-[4px] border px-4 py-3 text-left font-sans transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
                      isActive
                        ? "border-[#FF8E01]/60 bg-white/[0.07]"
                        : "border-white/10 bg-transparent hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    {/* progress bar for the active capability */}
                    <span
                      aria-hidden="true"
                      key={isActive ? `bar-${active}` : `idle-${idx}`}
                      className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#FF8E01] to-[#f5447e] ${
                        isActive && !paused ? "home-ai-progress" : isActive ? "w-full" : "w-0"
                      }`}
                      style={{ animationDuration: `${cycleMs(active)}ms` }}
                    />
                    <span
                      className={`font-display text-lg font-bold tabular-nums transition-colors ${
                        isActive ? "text-[#FF8E01]" : "text-white/35"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-sm font-medium transition-colors ${
                        isActive ? "text-white" : "text-slate-300/80 group-hover:text-white"
                      }`}
                    >
                      {cap.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Active capability panel with orbiting core */}
          <div
            className={`relative flex flex-col overflow-hidden rounded-[4px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-8 transition-all delay-300 duration-1000 sm:p-10 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10"
            >
              <div className="logo-sheen-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
            </div>

            {/* Live demo stage: an animated scene for the active capability */}
            <div className="relative overflow-hidden rounded-[4px] border border-white/12 bg-[#080132]/80 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f5447e]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF8E01]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                </span>
                <span className="min-w-0 flex-1 truncate font-sans text-[11px] text-slate-300/70">
                  yaa.ai / {current.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF8E01]/40 bg-[#FF8E01]/10 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[#FF8E01]">
                  <span aria-hidden="true" className="service-dot-pulse h-1.5 w-1.5 rounded-full bg-[#FF8E01]" />
                  Live
                </span>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 top-10 opacity-[0.06] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:16px_16px]"
              />
              <div key={active} className="relative px-4 py-5 sm:px-6">
                <AiCapabilityScene index={active} />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-slate-400">
                <span>Capability</span>
                <span className="tabular-nums text-[#FF8E01]">
                  {String(active + 1).padStart(2, "0")} / {String(AI_CAPABILITIES.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF8E01]">
              Active capability
            </p>
            <div key={active} className="brand-spotlight-enter" aria-live="polite">
              <h3 className="mt-2 text-2xl text-white sm:text-[1.75rem]">{current.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/85 sm:text-base">
                {current.body}
              </p>
            </div>

            <div className="mt-auto pt-7">
              <Link
                href="/services"
                className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-8 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                <span
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
                <span className="relative z-10">Explore AI development</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
