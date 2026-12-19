"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LightSectionBackdropCanvas } from "./LightSectionBackdropCanvas";

export function CustomersSection() {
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="yaa-connect"
      ref={sectionRef}
      aria-label="Yaa Connect HRMS Platform"
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* High-contrast rotating diamond & ripple backdrop for ivory #F5F1E8 */}
      <LightSectionBackdropCanvas variant="diamonds" />

      <div className="relative z-10 mx-auto max-w-[1040px]">
        <div className="relative flex flex-col lg:block">
          {/* Main dark #080132 showcase block */}
          <div
            className={`relative overflow-hidden bg-[#080132] px-8 py-12 text-white shadow-2xl shadow-[#080132]/20 transition-all duration-700 ease-out sm:px-14 sm:py-16 lg:w-[80%] lg:py-20 lg:pr-56 ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* Animated top amber edge sheen + breathing warm glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10"
            >
              <div className="logo-sheen-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
            </div>
            <div
              aria-hidden="true"
              className="hero-pulse-glow pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative z-10 max-w-lg">
              <p className="font-display text-xl font-semibold leading-relaxed text-[#F5F1E8] sm:text-2xl">
                A comprehensive HRMS platform that empowers organizations to
                streamline attendance, payroll, and workforce operations
                effortlessly.
              </p>

              <Link
                href="/contact"
                className="relative mt-7 inline-flex items-center justify-center overflow-hidden rounded-[2px] bg-[#FF8E01] px-7 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#080132] shadow-lg shadow-[#FF8E01]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff9e22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] sm:text-[13px]"
              >
                <span
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
                <span className="relative z-10">Explore Yaa Connect</span>
              </Link>
            </div>
          </div>

          {/* Overlapping right white card with floating Yaa Connect logo */}
          <div
            className={`relative z-20 mt-6 transition-all duration-700 delay-150 ease-out lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[340px] lg:-translate-y-1/2 xl:w-[370px] ${
              hasEntered
                ? "translate-x-0 opacity-100"
                : "translate-x-6 opacity-0"
            }`}
          >
            <div className="about-float-card group relative flex items-center justify-center overflow-hidden border border-[#080132]/10 bg-white px-8 py-12 shadow-[0_18px_50px_rgba(8,1,50,0.16)] transition-colors duration-300 hover:border-[#FF8E01]/60 sm:px-10 sm:py-14 lg:py-16">
              <div
                aria-hidden="true"
                className="logo-aura-pulse pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)] blur-xl"
              />
              <div className="logo-float-breathe relative overflow-hidden px-2 py-1 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="/images/image copy.png"
                  alt="Yaa Connect - Your Trusted Partner in HRMS Solutions"
                  width={686}
                  height={194}
                  className="relative h-auto w-full max-w-[260px] object-contain"
                />
                <div
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
