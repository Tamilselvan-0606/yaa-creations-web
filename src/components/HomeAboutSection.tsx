"use client";

import Image from "next/image";
import Link from "next/link";
import { LightSectionBackdropCanvas } from "./LightSectionBackdropCanvas";
import { useInView } from "./useInView";

const PILLARS = [
  {
    id: "who",
    title: "Who we are",
    body: "Founded in 2019, YAA Creations is a technology partner with offices in Chennai and a development centre in Rasipuram, serving clients across India, Singapore and Canada.",
  },
  {
    id: "approach",
    title: "Our approach",
    body: "We understand your business first, design with your users, then build, launch and keep improving, so every release moves a real outcome forward.",
  },
] as const;

const HIGHLIGHTS = [
  "Strategic technology partnership",
  "Deep industry understanding",
  "Innovative problem-solving",
  "Continuous evolution",
] as const;

export function HomeAboutSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.15);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-about-heading"
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-24"
    >
      <LightSectionBackdropCanvas variant="diamonds" />

      <div className="relative z-10 mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Layered photo collage */}
        <div
          className={`relative mx-auto w-full max-w-[540px] transition-all duration-1000 ease-out ${
            inView ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
          }`}
        >
          <div className="home-clip-reveal relative aspect-[4/3] w-[86%] overflow-hidden rounded-[4px] shadow-2xl shadow-[#080132]/20" data-in={inView}>
            <Image
              src="/images/Yaa-Creations-600x450.jpeg"
              alt="The YAA Creations team at the Rasipuram development centre"
              fill
              sizes="(min-width: 1024px) 460px, 86vw"
              className="service-image-drift object-cover"
            />
          </div>

          <div
            className={`absolute -bottom-10 right-0 w-[52%] transition-all delay-300 duration-1000 ease-out ${
              inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="about-float-card relative aspect-[4/3] overflow-hidden rounded-[4px] border-4 border-white shadow-xl shadow-[#080132]/25">
              <Image
                src="/images/gallery-img-2.jpeg"
                alt="YAA Creations team celebrating in the office"
                fill
                sizes="(min-width: 1024px) 280px, 52vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Since 2019 badge */}
          <div
            className={`absolute -left-3 top-6 transition-all delay-500 duration-700 sm:-left-6 ${
              inView ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#080132] text-center shadow-xl shadow-[#080132]/30 sm:h-28 sm:w-28">
              <span
                aria-hidden="true"
                className="about-core-ripple absolute inset-0 rounded-full border border-[#FF8E01]/60"
              />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F1E8]/80">
                Since
              </span>
              <span className="font-display text-3xl font-bold text-[#FF8E01] sm:text-4xl">
                2019
              </span>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="mt-8 lg:mt-0">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            About YAA Creations
          </p>
          <h2
            id="home-about-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.6rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Technology that turns{" "}
            <span className="relative inline-block text-[#FF8E01]">
              possibilities
              <span
                aria-hidden="true"
                className={`absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-[#FF8E01] to-[#f5447e] transition-transform delay-700 duration-700 ${
                  inView ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </span>{" "}
            into reality.
          </h2>
          <p
            className={`mt-5 max-w-xl text-sm leading-relaxed text-[#080132]/75 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            We partner with businesses to design, build and deliver intelligent
            digital solutions, from AI-powered platforms to custom enterprise
            software, mobile apps and cloud systems that are built to scale.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                style={{ transitionDelay: `${300 + idx * 150}ms` }}
                className={`group relative overflow-hidden rounded-[4px] border border-[#080132]/10 bg-white p-5 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:border-[#FF8E01]/60 hover:shadow-lg hover:shadow-[#080132]/10 ${
                  inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#FF8E01] transition-transform duration-500 group-hover:scale-x-100"
                />
                <h3 className="text-xl text-[#080132]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080132]/70">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((item, idx) => (
              <li
                key={item}
                style={{ transitionDelay: `${600 + idx * 90}ms` }}
                className={`flex items-center gap-3 text-sm font-medium text-[#080132]/85 transition-all duration-500 ${
                  inView ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF8E01]/15 text-[#FF8E01]">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div
            className={`mt-9 transition-all delay-700 duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <Link
              href="/about"
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-[#080132] px-8 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#080132]/25 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              <span
                aria-hidden="true"
                className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <span className="relative z-10">More about us</span>
              <span aria-hidden="true" className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
