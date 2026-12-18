"use client";

import { useInView } from "./useInView";
import { useScrollProgress } from "./useScrollProgress";

const MILESTONES = [
  {
    tag: "2019",
    title: "The beginning",
    body: "YAA Creations is founded in Chennai and starts delivering custom software for growing local businesses.",
  },
  {
    tag: "Team",
    title: "A home in Rasipuram",
    body: "Our development centre opens in Rasipuram, Namakkal, bringing engineering talent from across Tamil Nadu together.",
  },
  {
    tag: "Global",
    title: "Beyond borders",
    body: "Sales and delivery extend to Singapore and Canada, with clients across three countries.",
  },
  {
    tag: "Products",
    title: "Building our own",
    body: "Alongside client work we launch Yaa Connect, DocMotez, Doc DentQ, TurfyLock and AARUDAM AI.",
  },
  {
    tag: "Today",
    title: "AI-first partner",
    body: "100+ successful projects across seven industries, with AI and automation at the heart of what we build.",
  },
] as const;

export function AboutJourneySection() {
  const [headRef, inView] = useInView<HTMLDivElement>(0.3);
  const [trackRef, progress] = useScrollProgress<HTMLOListElement>(0.7);

  return (
    <section
      aria-labelledby="about-journey-heading"
      className="relative isolate w-full overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* Giant faded year watermark that drifts with scroll */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-6 select-none font-display text-[9rem] font-bold leading-none text-[#080132]/[0.04] sm:text-[14rem]"
        style={{ transform: `translateX(${-progress * 120}px)` }}
      >
        2019
      </span>

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div ref={headRef} className="max-w-2xl">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Our journey
          </p>
          <h2
            id="about-journey-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Engineering intelligent digital experiences{" "}
            <span className="text-[#FF8E01]">since 2019.</span>
          </h2>
          <p
            className={`mt-4 text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            From a small Chennai team to a technology partner serving India, Singapore
            and Canada, here is how we got here.
          </p>
        </div>

        <ol
          ref={trackRef}
          className="relative mt-14 grid gap-10 pl-14 lg:grid-cols-5 lg:gap-6 lg:pl-0 lg:pt-16"
        >
          {/* Vertical track (mobile) */}
          <span aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-[2px] bg-[#080132]/10 lg:hidden" />
          <span
            aria-hidden="true"
            className="absolute left-5 top-0 w-[2px] bg-gradient-to-b from-[#FF8E01] to-[#f5447e] lg:hidden"
            style={{ height: `${progress * 100}%` }}
          />
          {/* Horizontal track (desktop) */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-[1.4rem] hidden h-[2px] bg-[#080132]/10 lg:block" />
          <span
            aria-hidden="true"
            className="absolute left-0 top-[1.4rem] hidden h-[2px] bg-gradient-to-r from-[#FF8E01] to-[#f5447e] shadow-[0_0_10px_rgba(255,142,1,0.6)] lg:block"
            style={{ width: `${progress * 100}%` }}
          />

          {MILESTONES.map((milestone, idx) => {
            const reached = progress >= (idx + 0.2) / MILESTONES.length;
            return (
              <li key={milestone.title} className="relative">
                {/* Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[2.94rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-500 lg:-top-[3.29rem] lg:left-0 ${
                    reached
                      ? "scale-110 border-[#FF8E01] bg-[#FF8E01] shadow-[0_0_18px_rgba(255,142,1,0.6)]"
                      : "border-[#080132]/20 bg-white"
                  }`}
                >
                  {reached && <span className="about-core-ripple absolute inset-0 rounded-full border border-[#FF8E01]" />}
                </span>

                <div
                  className={`transition-all duration-700 ease-out ${
                    reached ? "translate-y-0 opacity-100" : "translate-y-6 opacity-25"
                  }`}
                >
                  <span className="font-display text-3xl font-bold text-[#FF8E01] sm:text-4xl">
                    {milestone.tag}
                  </span>
                  <h3 className="mt-2 text-xl text-[#080132]">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#080132]/70">{milestone.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
