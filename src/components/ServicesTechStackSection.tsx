"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ServiceSectionBackdropCanvas } from "./ServiceSectionBackdropCanvas";

const TECH_PILLARS = [
  {
    category: "Web & Frontend",
    items: "React • Next.js • JavaScript • HTML5 • CSS3",
  },
  {
    category: "Mobile Platforms",
    items: "Swift • Kotlin • Cross-Platform Apps",
  },
  {
    category: "Core & Backend",
    items: "Java • PHP • C • C++ • Scalable APIs",
  },
  {
    category: "AI & Data Science",
    items: "Python • Machine Learning • Intelligent Automation",
  },
] as const;

export function ServicesTechStackSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasEntered(true);
        observer.disconnect();
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      aria-labelledby="services-tech-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-6 py-16 text-white sm:px-10 sm:py-24"
    >
      {/* Animated ambient geometric & node backdrop */}
      <ServiceSectionBackdropCanvas theme="dark" variant={5} />

      {/* Subtle warm radial glow matching the brand palette */}
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute right-[-6%] top-1/2 h-[460px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Tech stack narrative */}
        <div
          className={`transition-all duration-700 ease-out lg:col-span-6 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="services-tech-heading"
            className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.65rem]"
          >
            Modern Technologies{" "}
            <span className="text-[#FF8E01]">Powering Every Build</span>
          </h2>

          <div
            aria-hidden="true"
            style={{ transitionDelay: hasEntered ? "60ms" : "0ms" }}
            className={`mt-3 h-[2px] w-14 origin-left bg-[#FF8E01] transition-transform duration-700 ease-out ${
              hasEntered ? "scale-x-100" : "scale-x-0"
            }`}
          />

          <p
            style={{ transitionDelay: hasEntered ? "80ms" : "0ms" }}
            className={`mt-4 font-sans text-sm leading-relaxed text-[#F5F1E8]/80 transition-all duration-700 ease-out sm:text-base ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            We pair proven languages, mobile frameworks, and AI ecosystems to
            deliver software that launches smoothly, scales cleanly, and stays
            maintainable for years.
          </p>

          <dl className="mt-7 divide-y divide-white/12 border-y border-white/12">
            {TECH_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.category}
                style={{
                  transitionDelay: hasEntered ? `${120 + idx * 75}ms` : "0ms",
                }}
                className={`flex flex-col gap-1 py-3.5 transition-all duration-500 ease-out hover:pl-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${
                  hasEntered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <dt className="flex shrink-0 items-center gap-2.5 font-display text-sm font-bold text-[#FF8E01]">
                  <span
                    aria-hidden="true"
                    style={{ animationDelay: `${idx * 400}ms` }}
                    className="service-dot-pulse h-1.5 w-1.5 rounded-full bg-[#FF8E01]"
                  />
                  <span>{pillar.category}</span>
                </dt>
                <dd className="font-sans text-xs leading-relaxed text-[#F5F1E8]/85 sm:text-right sm:text-[13px]">
                  {pillar.items}
                </dd>
              </div>
            ))}
          </dl>

          <div
            style={{ transitionDelay: hasEntered ? "400ms" : "0ms" }}
            className={`mt-8 transition-all duration-700 ease-out ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[4px] bg-[#FF8E01] px-7 py-3 font-display text-sm font-bold tracking-wide text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff9e22] hover:shadow-[#FF8E01]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8E01] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080132] sm:text-base"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>

        {/* Right column: Animated Yaa Creations Technology Wheel */}
        <div
          className={`flex justify-center transition-all duration-700 delay-150 lg:col-span-6 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="about-float-card group relative w-full max-w-[480px] overflow-hidden rounded-[4px] border border-[#FF8E01]/35 bg-[#050023] p-2 shadow-2xl shadow-black/50 transition-transform duration-500 hover:scale-[1.02]">
            <div
              aria-hidden="true"
              className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
            />
            <Image
              src="/images/image copy 6.png"
              alt="Yaa Creations full-stack technology ecosystem featuring React, Next.js, HTML, CSS, JavaScript, Java, C++, C, Python, PHP, Kotlin, and Swift"
              width={1266}
              height={1243}
              className="h-auto w-full rounded-[4px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
