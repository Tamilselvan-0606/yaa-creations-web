"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ServiceSectionBackdropCanvas } from "./ServiceSectionBackdropCanvas";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

interface NewsHighlight {
  value: string;
  label: string;
}

interface NewsStory {
  id: string;
  issue: string;
  publication: string;
  category: string;
  date: string;
  headline: string;
  excerpt: string;
  highlights: readonly NewsHighlight[];
}

const NEWS_STORIES: readonly NewsStory[] = [
  {
    id: "moneycontrol",
    issue: "01",
    publication: "Moneycontrol",
    category: "Featured Story",
    date: "Entrepreneur Spotlight",
    headline:
      "From earning Rs 3,500 monthly to building a Rs 1.5 crore software business, Eswaran Arumugam's journey from a Tamil Nadu village inspires aspiring entrepreneurs.",
    excerpt:
      "Chronicling Founder & CEO Eswaran Arumugam's rise from humble beginnings to leading Yaa Creations across 7 countries with custom software platforms and digital products.",
    highlights: [
      { value: "Rs 1.5 Cr", label: "Software Business" },
      { value: "7 Countries", label: "Global Reach" },
      { value: "Rs 3,500", label: "Starting Monthly Pay" },
    ],
  },
  {
    id: "times-of-india",
    issue: "02",
    publication: "The Times of India",
    category: "Regional Impact",
    date: "Growth Feature",
    headline:
      "A farmer's son watched his village's fortunes depend on farming; today, his Namakkal software company has 26 employees, clients in seven countries and Rs 1.5 crore in annual project revenue",
    excerpt:
      "Profiling how Yaa Creations grew in Namakkal into a 26-member software engineering team serving clients across seven countries with Rs 1.5 crore in annual project revenue.",
    highlights: [
      { value: "26", label: "Team Members" },
      { value: "7 Countries", label: "Client Presence" },
      { value: "Rs 1.5 Cr", label: "Annual Revenue" },
    ],
  },
  {
    id: "economic-times",
    issue: "03",
    publication: "The Economic Times",
    category: "Founder Spotlight",
    date: "Startup Story",
    headline:
      "Farmer's son from small Tamil Nadu village builds Rs 1.5-crore software business after quitting nine-year Chennai IT career & starting with just two laptops",
    excerpt:
      "An inspiring entrepreneurial journey from a small village in Tamil Nadu to building Yaa Creations from two laptops into a thriving Rs 1.5-crore global software enterprise.",
    highlights: [
      { value: "9 Years", label: "Chennai IT Experience" },
      { value: "2 Laptops", label: "Initial Setup" },
      { value: "Rs 1.5 Cr", label: "Annual Revenue" },
    ],
  },
] as const;

const STORY_DURATION_MS = 5500;

export function OurNewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [hasEntered, setHasEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasEntered(true);
        observer.disconnect();
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NEWS_STORIES.length);
    }, STORY_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const current = NEWS_STORIES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + NEWS_STORIES.length) % NEWS_STORIES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % NEWS_STORIES.length);
  };

  return (
    <section
      id="our-news"
      ref={sectionRef}
      aria-labelledby="our-news-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-6 py-16 text-[#080132] sm:px-10 sm:py-24"
    >
      {/* Subtle animated ambient backdrop */}
      <ServiceSectionBackdropCanvas theme="light" variant={4} />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        {/* Section header */}
        <div
          className={`flex flex-col items-start justify-between gap-4 border-b border-[#080132]/15 pb-6 transition-all duration-700 sm:flex-row sm:items-end ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF8E01]">
                Press &amp; Media Coverage
              </span>
            </div>
            <h2
              id="our-news-heading"
              className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#080132] sm:text-4xl lg:text-[2.75rem]"
            >
              Our News
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#080132]/75 sm:text-right">
            Recognized across leading national business publications for
            founder-led growth and global software engineering.
          </p>
        </div>

        {/* Interactive Split Press Showcase */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Clean editorial publication switcher */}
          <div
            className={`transition-all duration-700 delay-100 lg:col-span-5 ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <div className="divide-y divide-[#080132]/12 border-y border-[#080132]/12">
              {NEWS_STORIES.map((story, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative flex w-full flex-col gap-1.5 py-5 pl-5 pr-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
                      isActive ? "bg-white/60" : "hover:bg-white/35"
                    }`}
                  >
                    {/* Active vertical accent indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-4 left-0 top-4 w-[3px] rounded-full transition-all duration-300 ${
                        isActive
                          ? "scale-y-100 bg-[#FF8E01]"
                          : "scale-y-50 bg-[#080132]/15 group-hover:scale-y-75 group-hover:bg-[#FF8E01]/60"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-xl font-bold tracking-tight transition-colors duration-200 sm:text-2xl ${
                          isActive
                            ? "text-[#080132]"
                            : "text-[#080132]/65 group-hover:text-[#080132]"
                        }`}
                      >
                        {story.publication}
                      </span>
                      <span
                        className={`font-sans text-xs font-bold ${
                          isActive ? "text-[#FF8E01]" : "text-[#080132]/40"
                        }`}
                      >
                        {story.issue}
                      </span>
                    </div>

                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8E01]">
                      {story.category} • {story.date}
                    </span>

                    <p className="mt-1 line-clamp-2 font-sans text-xs leading-relaxed text-[#080132]/70 sm:text-sm">
                      {story.headline}
                    </p>

                    {/* Auto-advance progress line on active item */}
                    {isActive && !prefersReducedMotion && !isPaused && (
                      <div
                        aria-hidden="true"
                        className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[#080132]/10"
                      >
                        <div
                          key={`progress-${story.id}-${activeIndex}`}
                          style={{ animationDuration: `${STORY_DURATION_MS}ms` }}
                          className="gallery-story-progress h-full w-full bg-[#FF8E01]"
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Dark #080132 Spotlight Stage */}
          <div
            className={`transition-all duration-700 delay-200 lg:col-span-7 ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <article className="relative overflow-hidden rounded-[4px] border border-[#FF8E01]/25 bg-[#080132] p-7 text-white shadow-2xl shadow-[#080132]/25 sm:p-10">
              {/* Top animated sheen + ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10"
              >
                <div className="logo-sheen-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
              </div>
              <div
                aria-hidden="true"
                className="hero-pulse-glow pointer-events-none -right-20 -top-20 absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)] blur-2xl"
              />

              <div key={current.id} className="hero-animate-enter relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF8E01]" />
                    {current.publication} • {current.category}
                  </span>
                  <span className="font-sans text-xs font-semibold text-[#F5F1E8]/60">
                    {current.issue} / 0{NEWS_STORIES.length}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-[1.8rem]">
                  {current.headline}
                </h3>

                <p className="mt-4 font-sans text-sm leading-relaxed text-[#F5F1E8]/80 sm:text-base">
                  {current.excerpt}
                </p>

                {/* Story metric highlights */}
                <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-white/12 py-5">
                  {current.highlights.map((stat) => (
                    <div key={stat.label}>
                      <dt className="font-display text-lg font-bold text-[#FF8E01] sm:text-2xl">
                        {stat.value}
                      </dt>
                      <dd className="mt-0.5 font-sans text-[11px] font-medium text-[#F5F1E8]/70 sm:text-xs">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Actions: Media Inquiry + Prev/Next circular buttons */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-[4px] bg-[#FF8E01] px-6 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#080132] shadow-md shadow-[#FF8E01]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff9e22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] sm:text-sm"
                  >
                    Media Inquiry
                  </Link>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous news story"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F1E8] transition-colors duration-200 hover:border-[#FF8E01] hover:bg-[#FF8E01] hover:text-[#080132] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next news story"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F1E8] transition-colors duration-200 hover:border-[#FF8E01] hover:bg-[#FF8E01] hover:text-[#080132] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
