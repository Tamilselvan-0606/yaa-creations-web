"use client";

import Link from "next/link";
import { useInView } from "./useInView";

const REASONS = [
  {
    title: "Business-focused engineering",
    body: "Every technical decision is tied back to the business outcome it should move.",
  },
  {
    title: "Experienced technical professionals",
    body: "Engineers, designers, cloud specialists, QA, project managers and business analysts under one roof.",
  },
  {
    title: "Custom-built solutions",
    body: "Software shaped around your workflow, not the other way around.",
  },
  {
    title: "Transparent communication",
    body: "Clear scope, regular demos and early warning when anything changes.",
  },
  {
    title: "Scalable architecture",
    body: "Systems designed to handle more users, more data and more integrations as you grow.",
  },
  {
    title: "Security-focused development",
    body: "Access control, data protection and patching built in from the first sprint.",
  },
  {
    title: "Long-term technology partnership",
    body: "Support, measurement and improvement continue well after launch day.",
  },
] as const;

function ReasonRow({ index, title, body }: { index: number; title: string; body: string }) {
  const [rowRef, inView] = useInView<HTMLLIElement>(0.3);

  return (
    <li
      ref={rowRef}
      className={`group relative grid grid-cols-[3.5rem_1fr] items-start gap-4 border-b border-[#080132]/10 py-6 transition-all duration-700 ease-out first:pt-0 sm:grid-cols-[4.5rem_1fr] ${
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {/* Sweep underline on hover */}
      <span
        aria-hidden="true"
        className="absolute -bottom-px left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#FF8E01] to-[#f5447e] transition-transform duration-500 group-hover:scale-x-100"
      />
      <span className="font-display text-4xl font-bold leading-none text-[#080132]/15 transition-colors duration-300 group-hover:text-[#FF8E01] sm:text-5xl">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="transition-transform duration-300 group-hover:translate-x-1">
        <h3 className="text-xl text-[#080132] sm:text-2xl">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#080132]/70 sm:text-base">{body}</p>
      </div>
    </li>
  );
}

export function HomeWhyChooseSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.1);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-why-heading"
      className="relative isolate w-full overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="relative z-10 mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Why choose YAA Creations?
          </p>
          <h2
            id="home-why-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            More than a development company.{" "}
            <span className="text-[#FF8E01]">Your technology partner.</span>
          </h2>
          <p
            className={`mt-5 max-w-md text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            100+ projects delivered since 2019 have taught us that great software is
            built with clients, not just for them.
          </p>

          {/* Animated emblem */}
          <div
            aria-hidden="true"
            className={`relative mt-10 hidden h-48 w-48 transition-all delay-300 duration-1000 lg:block ${
              inView ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <div className="about-orbit-spin absolute inset-0 rounded-full border border-dashed border-[#080132]/25">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#FF8E01]" />
            </div>
            <div className="about-orbit-reverse absolute inset-6 rounded-full border border-[#f5447e]/40">
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#f5447e]" />
            </div>
            <div className="absolute inset-12 flex flex-col items-center justify-center rounded-full bg-[#080132] text-center">
              <span className="font-display text-3xl font-bold text-[#FF8E01]">95%</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                Client
                <br />
                satisfaction
              </span>
            </div>
          </div>

          <div
            className={`mt-10 transition-all delay-300 duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <Link
              href="/contact"
              className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-[4px] bg-[#080132] px-8 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#080132]/25 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              <span
                aria-hidden="true"
                className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <span className="relative z-10">Work with us</span>
            </Link>
          </div>
        </div>

        <ol>
          {REASONS.map((reason, idx) => (
            <ReasonRow key={reason.title} index={idx} title={reason.title} body={reason.body} />
          ))}
        </ol>
      </div>
    </section>
  );
}
