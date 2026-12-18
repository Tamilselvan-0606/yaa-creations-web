"use client";

import Link from "next/link";
import { useInView } from "./useInView";

const TAPE_WORDS = Array.from({ length: 8 }, () => "We Make IT Happen");

function Tape({ direction, tone }: { direction: "left" | "right"; tone: "amber" | "pink" }) {
  const items = [...TAPE_WORDS, ...TAPE_WORDS];
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden py-3 ${tone === "amber" ? "bg-[#FF8E01] text-[#080132]" : "bg-[#f5447e] text-white"}`}
    >
      <div className={`flex w-max ${direction === "left" ? "gallery-marquee-left" : "gallery-marquee-right"}`}>
        {items.map((word, idx) => (
          <span
            key={idx}
            className="flex items-center gap-5 px-5 font-display text-lg font-bold uppercase tracking-wider whitespace-nowrap sm:text-xl"
          >
            {word}
            <span>&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function HomeClosingCtaSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.2);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-cta-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] text-white"
    >
      {/* Crossing marquee tapes */}
      <div className="relative h-28 sm:h-32">
        <div className="absolute inset-x-[-5%] top-6 rotate-[-2deg]">
          <Tape direction="left" tone="amber" />
        </div>
        <div className="absolute inset-x-[-5%] top-8 rotate-[2deg] opacity-90">
          <Tape direction="right" tone="pink" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute bottom-[-30%] left-1/2 h-[30rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,142,1,0.22)_0%,rgba(245,68,126,0.12)_40%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[900px] px-4 pb-20 pt-10 text-center sm:px-8 sm:pb-28">
        <h2
          id="home-cta-heading"
          className={`text-4xl leading-tight tracking-tight transition-all duration-700 sm:text-5xl lg:text-6xl ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          Have an idea?
          <span className="hero-text-shimmer mt-1 block">Let&apos;s engineer what&apos;s next.</span>
        </h2>
        <p
          className={`mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-300/85 transition-all delay-150 duration-700 sm:text-base ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          Whether you are building something new or transforming an existing
          business, our team is ready to help you plan it, build it and grow it.
        </p>

        <div
          className={`mt-10 flex flex-col items-center justify-center gap-4 transition-all delay-300 duration-700 sm:flex-row ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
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
            <span className="relative z-10">Start your project</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-[4px] border border-white/30 px-8 font-display text-sm font-bold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF8E01] hover:text-[#FF8E01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
          >
            Contact our team
          </Link>
        </div>

        <div
          className={`mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-300/80 transition-all delay-500 duration-700 ${
            inView ? "opacity-100" : "opacity-0"
          }`}
        >
          <a href="mailto:info@yaacreations.com" className="transition-colors hover:text-[#FF8E01]">
            info@yaacreations.com
          </a>
          <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />
          <a href="tel:+919080185828" className="transition-colors hover:text-[#FF8E01]">
            +91 90801 85828
          </a>
          <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />
          <span>Chennai &middot; Rasipuram &middot; Singapore &middot; Canada</span>
        </div>
      </div>
    </section>
  );
}
