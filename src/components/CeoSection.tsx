"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const CRAFT_LINKS = [
  {
    label: "OUR VALUES",
    href: "#our-values",
    dotClass: "bg-white",
  },
  {
    label: "OUR BRANDS",
    href: "#our-brands",
    dotClass: "bg-neutral-300",
  },
  {
    label: "OUR NEWS",
    href: "#our-news",
    dotClass: "bg-neutral-400",
  },
] as const;

export function CeoSection() {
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
      ref={sectionRef}
      aria-labelledby="ceo-heading"
      className="relative isolate w-full overflow-hidden bg-[#2b2b2b] px-6 pt-12 text-white sm:px-10 sm:pt-16"
    >
      {/* Slightly lighter monochrome concrete studio lighting & soft mottled shade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_68%_at_50%_24%,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.08)_46%,rgba(0,0,0,0.45)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_35%,rgba(255,255,255,0.07)_0%,transparent_48%),radial-gradient(circle_at_78%_30%,rgba(255,255,255,0.06)_0%,transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <div className="relative z-10 mx-auto flex max-w-[1160px] flex-col items-center text-center">
        {/* Centered editorial headline with white hand-drawn brush underline on "craft" */}
        <h2
          id="ceo-heading"
          className={`max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-white transition-all duration-700 sm:text-5xl lg:text-[3.5rem] ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          Business software
          <span className="block">
            is our{" "}
            <span className="relative inline-block text-white">
              craft
              <svg
                viewBox="0 0 140 16"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 11 C 38 4, 96 4, 136 9"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </span>
        </h2>

        {/* Horizontal dot-accented quick links */}
        <nav
          aria-label="Explore Yaa Creations highlights"
          className={`mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 transition-all duration-700 delay-200 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          {CRAFT_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:text-neutral-300 sm:text-sm"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125 ${item.dotClass}`}
              />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Bottom-anchored black-and-white CEO portrait */}
        <div
          className={`relative mt-8 flex w-full justify-center transition-all duration-700 delay-300 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="relative h-[300px] w-[320px] overflow-hidden rounded-[4px] border border-white/15 bg-[#1e1e1e] shadow-2xl shadow-black/50 sm:h-[356px] sm:w-[380px]">
            <Image
              src="/images/images-ceo.jpeg"
              alt="Founder and CEO of Yaa Creations"
              width={399}
              height={501}
              className="block h-full w-full object-cover object-bottom grayscale brightness-110 contrast-110"
              style={{
                transform: "scale(1.12)",
                transformOrigin: "50% 100%",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
