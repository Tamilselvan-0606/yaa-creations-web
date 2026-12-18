"use client";

import { useInView } from "./useInView";
import { useScrollProgress } from "./useScrollProgress";

const PRINCIPLES = [
  {
    title: "Strategic technology partnership",
    body: "We work as an extension of your team, not a vendor on the side. We join your planning, challenge assumptions and share responsibility for the outcome.",
    points: ["Joint roadmaps", "Shared success metrics", "Single point of contact"],
    tone: "navy",
  },
  {
    title: "Deep industry understanding",
    body: "Healthcare, finance, retail, education, logistics, hospitality and real estate each have their own rules. We learn yours before we design anything.",
    points: ["Domain workshops", "Compliance awareness", "Workflow mapping"],
    tone: "amber",
  },
  {
    title: "Innovative problem-solving",
    body: "From AI copilots to automated workflows, we look for the simplest technology that removes the real bottleneck rather than the most fashionable one.",
    points: ["Rapid prototypes", "AI where it adds value", "Proof before scale"],
    tone: "pink",
  },
  {
    title: "Business alignment",
    body: "Every feature traces back to a goal you care about: revenue, cost, time saved or customer experience. If it doesn't move one of them, we say so.",
    points: ["Outcome-led scope", "Measurable KPIs", "Honest trade-offs"],
    tone: "ivory",
  },
  {
    title: "Continuous evolution",
    body: "Launch is the start. We monitor, measure and improve so your software keeps pace with your business, your users and new technology.",
    points: ["Post-launch analytics", "Regular releases", "Long-term support"],
    tone: "navy",
  },
] as const;

const TONES = {
  navy: "bg-[#080132] text-white",
  amber: "bg-[#FF8E01] text-[#080132]",
  pink: "bg-[#f5447e] text-white",
  ivory: "bg-[#F5F1E8] text-[#080132] border border-[#080132]/10",
} as const;

export function AboutApproachSection() {
  const [headRef, inView] = useInView<HTMLDivElement>(0.3);
  const [stackRef, progress] = useScrollProgress<HTMLDivElement>(0.35);
  const count = PRINCIPLES.length;

  return (
    <section
      aria-labelledby="about-approach-heading"
      className="relative isolate w-full bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="relative z-10 mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div ref={headRef} className="lg:sticky lg:top-28 lg:self-start">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            How we partner
          </p>
          <h2
            id="about-approach-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            A technology partner, <span className="text-[#FF8E01]">not only a software company.</span>
          </h2>
          <p
            className={`mt-5 max-w-md text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Five principles shape every engagement, whether it&apos;s a two-week
            prototype or a multi-year platform.
          </p>

          {/* Step counter that follows the stack */}
          <div className="mt-10 hidden items-center gap-4 lg:flex" aria-hidden="true">
            <span className="font-display text-6xl font-bold tabular-nums text-[#080132]">
              {String(Math.min(count, Math.floor(progress * count) + 1)).padStart(2, "0")}
            </span>
            <div className="h-[2px] flex-1 overflow-hidden bg-[#080132]/10">
              <div
                className="h-full bg-gradient-to-r from-[#FF8E01] to-[#f5447e]"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <span className="font-display text-2xl font-bold text-[#080132]/30">
              {String(count).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Sticky stacking cards */}
        <div ref={stackRef} className="relative">
          {PRINCIPLES.map((principle, idx) => {
            // Cards behind the active one shrink and dim slightly.
            const depth = Math.max(0, progress * count - idx - 1);
            const scale = 1 - Math.min(depth, 3) * 0.04;
            const dim = Math.min(depth, 3) * 0.12;
            return (
              <div
                key={principle.title}
                className="sticky pb-6"
                style={{ top: `${6 + idx * 1.25}rem` }}
              >
                <article
                  className={`relative origin-top overflow-hidden rounded-[6px] p-8 shadow-[0_20px_60px_rgba(8,1,50,0.18)] transition-[transform,filter] duration-300 ease-out sm:p-10 ${TONES[principle.tone]}`}
                  style={{ transform: `scale(${scale})`, filter: `brightness(${1 - dim})` }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -top-8 font-display text-[8rem] font-bold leading-none opacity-10"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] opacity-70">
                    Principle {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-2xl sm:text-3xl">{principle.title}</h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-85 sm:text-base">
                    {principle.body}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {principle.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full border border-current/25 px-3.5 py-1.5 text-xs font-semibold tracking-wide"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
