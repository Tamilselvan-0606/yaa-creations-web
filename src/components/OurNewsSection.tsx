"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useInView } from "./useInView";
import { usePrefersReducedMotion } from "./useScrollProgress";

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

const STORY_DURATION_MS = 6500;
const EXIT_MS = 520;
const SWIPE_THRESHOLD = 70;
const RING_RADIUS = 21;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/** Counts the numeric part of a value like "Rs 1.5 Cr" or "Rs 3,500" up from zero. */
function CountUpValue({ value, run }: { value: string; run: boolean }) {
  const reduceMotion = usePrefersReducedMotion();
  const raw = value.match(/[\d,]*\.?\d+/)?.[0] ?? "";
  const hasNumber = raw !== "";
  const target = Number(raw.replace(/,/g, ""));
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  const useCommas = raw.includes(",");
  const [display, setDisplay] = useState<number | null>(null);

  useEffect(() => {
    if (!hasNumber || !run || reduceMotion) return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1300, 1);
      setDisplay(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasNumber, run, reduceMotion, target]);

  if (!hasNumber || reduceMotion) return <>{value}</>;
  if (display === null) return <>{value.replace(raw, "0")}</>;

  const formatted = useCommas
    ? Math.round(display).toLocaleString("en-IN")
    : display.toFixed(decimals);
  return <>{value.replace(raw, formatted)}</>;
}

export function OurNewsSection() {
  const [sectionRef, hasEntered] = useInView<HTMLElement>(0.12);
  const reduceMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [exitingId, setExitingId] = useState<string | null>(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<number | null>(null);
  const exitTimer = useRef<number | undefined>(undefined);

  const count = NEWS_STORIES.length;
  const current = NEWS_STORIES[activeIndex];

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  const goTo = (index: number, flingCurrent = false) => {
    const next = (index + count) % count;
    if (next === activeIndex) return;
    if (flingCurrent && !reduceMotion) {
      setExitingId(NEWS_STORIES[activeIndex].id);
      window.clearTimeout(exitTimer.current);
      exitTimer.current = window.setTimeout(() => setExitingId(null), EXIT_MS);
    }
    setActiveIndex(next);
  };

  const handleNext = () => goTo(activeIndex + 1, true);
  const handlePrev = () => goTo(activeIndex - 1);

  const onDeckKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    // Only the front card is draggable; peeking cards stay clickable.
    if (!(event.target as HTMLElement).closest('[data-front="true"]')) return;
    dragStart.current = event.clientX;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    setDragX(event.clientX - dragStart.current);
  };

  const onPointerUp = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    setIsDragging(false);
    if (dragX <= -SWIPE_THRESHOLD) handleNext();
    else if (dragX >= SWIPE_THRESHOLD) handlePrev();
    setDragX(0);
  };

  const headingLetters = "Our News".split("");
  const autoplay = hasEntered && !reduceMotion;

  return (
    <section
      id="our-news"
      ref={sectionRef}
      aria-labelledby="our-news-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] text-[#080132]"
    >
      {/* Static newspaper typography backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        {/* Giant "News" bottom right */}
        <p className="absolute -bottom-10 -right-6 font-display text-[9rem] font-bold leading-none text-[#080132]/[0.09] sm:text-[14rem] lg:text-[18rem]">
          News
        </p>
        {/* Dateline strips */}
        <p className="absolute left-0 right-0 top-5 whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.5em] text-[#080132]/25">
          {"Breaking news · In the press · Featured story · Founder spotlight · Business daily · Media coverage · ".repeat(4)}
        </p>
        <p className="absolute bottom-16 left-0 right-0 whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.5em] text-[#080132]/25">
          {"Top stories · Headlines · Editorial · Startup story · National news · Growth feature · ".repeat(4)}
        </p>
        {/* Left margin: outlined vertical word + masthead (2xl screens only, where the margin is wide enough) */}
        <p className="absolute left-6 top-1/2 hidden -translate-y-1/2 rotate-180 font-display text-[7rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(8,1,50,0.14)] [writing-mode:vertical-rl] 2xl:left-10 2xl:block 2xl:text-[8.5rem]">
          Stories
        </p>
        <p className="absolute left-[12rem] top-1/2 hidden -translate-y-1/2 rotate-180 whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.5em] text-[#080132]/25 [writing-mode:vertical-rl] 2xl:block">
          In the press &middot; Media coverage &middot; Featured
        </p>
        {/* Right margin: outlined vertical word (very wide screens) */}
        <p className="absolute right-20 top-1/2 hidden -translate-y-1/2 font-display text-[8.5rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(8,1,50,0.12)] [writing-mode:vertical-rl] 2xl:block">
          Press
        </p>
        {/* Vertical masthead on the right edge */}
        <p className="absolute right-4 top-24 hidden font-display text-5xl font-bold uppercase leading-none tracking-[0.3em] text-[#080132]/[0.12] [writing-mode:vertical-rl] xl:block">
          The Daily Edition
        </p>
      </div>

      {/* Giant faded masthead watermark */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-6 top-10 select-none font-display text-[7rem] font-bold leading-none text-[#080132]/[0.08] transition-all duration-[1600ms] sm:text-[11rem] lg:text-[13rem] ${
          hasEntered ? "translate-x-0 opacity-100" : "-translate-x-24 opacity-0"
        }`}
      >
        Headlines
      </span>

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 pt-16 sm:px-10 sm:pt-24">
        {/* Header */}
        <div className="relative flex flex-col items-start justify-between gap-5 pb-7 sm:flex-row sm:items-end">
          <div>
            <div
              className={`inline-flex items-center gap-2 transition-all duration-700 ${
                hasEntered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="contact-ring-ripple absolute inset-0 rounded-full bg-[#FF8E01]/60" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-[#FF8E01]" />
              </span>
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF8E01]">
                Press &amp; Media Coverage
              </span>
            </div>
            <h2
              id="our-news-heading"
              aria-label="Our News"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#080132] sm:text-5xl lg:text-[3.5rem]"
            >
              {headingLetters.map((letter, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className={`inline-block ${hasEntered ? "hero-word-reveal" : "opacity-0"}`}
                  style={{ animationDelay: `${120 + idx * 55}ms` }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}
            </h2>
          </div>

          <p
            className={`max-w-md font-sans text-sm leading-relaxed text-[#080132]/75 transition-all delay-300 duration-700 sm:text-right ${
              hasEntered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Recognized across leading national business publications for
            founder-led growth and global software engineering.
          </p>

          {/* Self-drawing rule */}
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[#080132]/10" />
          <span
            aria-hidden="true"
            className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#FF8E01] via-[#f5447e] to-transparent transition-transform delay-500 duration-[1400ms] ease-out ${
              hasEntered ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* ---------- Left: issue counter + story selector ---------- */}
          <div
            className={`transition-all delay-200 duration-1000 ease-out lg:col-span-4 ${
              hasEntered ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Compact issue counter */}
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#080132]/55">
                  In the press
                </p>
                <p className="mt-1 font-sans text-sm text-[#080132]/70">
                  {count} national features
                </p>
              </div>
              <div className="flex items-end gap-2" aria-hidden="true">
                <span className="relative block h-[3.75rem] overflow-hidden [perspective:600px]">
                  <span
                    key={current.id}
                    className="news-flip-in block bg-gradient-to-br from-[#FF8E01] to-[#f5447e] bg-clip-text font-display text-[3.75rem] font-bold leading-none text-transparent"
                  >
                    {current.issue}
                  </span>
                </span>
                <span className="mb-2 font-display text-lg font-bold text-[#080132]/30">
                  / {String(count).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Editorial table of contents */}
            <ol className="mt-6 border-t border-[#080132]/15">
              {NEWS_STORIES.map((story, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={story.id}
                    style={{ transitionDelay: hasEntered ? `${400 + idx * 120}ms` : "0ms" }}
                    className={`border-b border-[#080132]/15 transition-all duration-700 ${
                      hasEntered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => goTo(idx, idx > activeIndex)}
                      aria-current={isActive ? "true" : undefined}
                      className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[4px] py-5 pl-5 pr-2 transition-colors duration-500 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                    >
                      {/* Accent bar for the active story */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-4 bottom-4 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#FF8E01] to-[#f5447e] transition-transform duration-500 ${
                          isActive ? "scale-y-100" : "scale-y-0"
                        }`}
                      />
                      <span
                        className={`font-display text-2xl font-bold tabular-nums leading-none transition-colors duration-500 ${
                          isActive ? "text-[#FF8E01]" : "text-[#080132]/20 group-hover:text-[#080132]/40"
                        }`}
                      >
                        {story.issue}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block font-display text-xl font-bold leading-tight tracking-tight transition-colors duration-500 sm:text-[1.4rem] ${
                            isActive ? "text-[#080132]" : "text-[#080132]/60 group-hover:text-[#080132]"
                          }`}
                        >
                          {story.publication}
                        </span>
                        <span className="mt-1 block truncate font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f5447e]">
                          {story.category}
                        </span>
                        <span className="mt-0.5 block truncate font-sans text-xs text-[#080132]/50">{story.date}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                          isActive
                            ? "rotate-0 border-[#080132] bg-[#080132] text-[#FF8E01]"
                            : "-rotate-45 border-[#080132]/20 text-[#080132]/50 group-hover:rotate-0 group-hover:border-[#FF8E01] group-hover:text-[#FF8E01]"
                        }`}
                      >
                        &rarr;
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <p className="mt-6 hidden items-center gap-2 text-xs text-[#080132]/45 lg:flex">
              <span aria-hidden="true" className="news-swipe-hint inline-block">&larr; &rarr;</span>
              Swipe the card or use your arrow keys
            </p>

            {/* Faded masthead words filling the space under the list (same style as "Headlines") */}
            <p
              aria-hidden="true"
              className={`pointer-events-none mt-10 hidden select-none font-display text-[4.5rem] font-bold xl:text-[5rem] leading-[0.85] tracking-tight text-[#080132]/[0.08] transition-all delay-700 duration-[1600ms] lg:block ${
                hasEntered ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"
              }`}
            >
              Read
              <br />
              all about
              <br />
              it.
            </p>
          </div>

          {/* ---------- Right: stacked press-card deck ---------- */}
          <div
            className={`transition-all delay-300 duration-1000 ease-out lg:col-span-8 ${
              hasEntered ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Press coverage"
              tabIndex={0}
              onKeyDown={onDeckKeyDown}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className={`relative grid touch-pan-y select-none pt-16 focus-visible:outline-none ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              {NEWS_STORIES.map((story, idx) => {
                const offset = (idx - activeIndex + count) % count;
                const isFront = offset === 0;
                const isExiting = story.id === exitingId;

                let transform: string;
                let zIndex: number;
                let opacity = 1;
                if (isExiting) {
                  transform = "translate3d(-120%, -4%, 0) rotate(-14deg)";
                  zIndex = 40;
                  opacity = 0;
                } else if (isFront) {
                  transform = `translate3d(${dragX}px, 0, 0) rotate(${dragX / 28}deg)`;
                  zIndex = 30;
                } else {
                  transform = `translate3d(0, ${-offset * 30}px, 0) scale(${1 - offset * 0.05})`;
                  zIndex = 30 - offset * 10;
                }

                return (
                  <article
                    key={story.id}
                    aria-hidden={!isFront}
                    data-front={isFront}
                    onClick={!isFront ? () => goTo(idx, false) : undefined}
                    style={{
                      transform,
                      zIndex,
                      opacity,
                      transition: isDragging && isFront
                        ? "none"
                        : `transform ${isExiting ? EXIT_MS : 650}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${isExiting ? EXIT_MS : 650}ms ease`,
                    }}
                    className={`relative origin-top overflow-hidden rounded-[8px] border [grid-area:1/1] ${
                      isFront
                        ? "border-[#FF8E01]/30 bg-[#080132] text-white shadow-[0_30px_80px_rgba(8,1,50,0.35)]"
                        : offset === 1
                          ? "border-[#080132]/15 bg-[#1b1250] text-white shadow-lg"
                          : "border-[#080132]/15 bg-[#2c2266] text-white shadow-md"
                    }`}
                  >
                    {/* Masthead bar (peeks above the stack on back cards) */}
                    <div className="relative flex h-[30px] items-center justify-between border-b border-white/10 bg-white/[0.04] px-6">
                      <span className="font-display text-sm font-bold tracking-wide text-[#F5F1E8]">
                        {story.publication}
                      </span>
                      <span className="font-sans text-[11px] font-semibold text-[#F5F1E8]/55">
                        No. {story.issue}
                      </span>
                      {isFront && (
                        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
                          <span className="logo-sheen-sweep block h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
                        </span>
                      )}
                    </div>

                    <div
                      key={isFront ? `front-${story.id}-${activeIndex}` : `back-${story.id}`}
                      className={`relative p-7 sm:p-10 ${isFront ? "" : "opacity-0"}`}
                      aria-live={isFront ? "polite" : undefined}
                    >
                      {/* Decorative oversized quote + glow */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-2 -top-10 font-display text-[11rem] leading-none text-[#FF8E01]/10"
                      >
                        &rdquo;
                      </span>
                      <div
                        aria-hidden="true"
                        className="hero-pulse-glow pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.2)_0%,transparent_70%)] blur-2xl"
                      />

                      <span
                        className={`relative inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01] ${isFront ? "hero-word-reveal" : ""}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF8E01]" />
                        {story.category} &bull; {story.date}
                      </span>

                      <h3 className="relative mt-5 font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-[1.85rem]">
                        {story.headline.split(" ").map((word, wIdx) => (
                          <span
                            key={wIdx}
                            className={`mr-[0.28em] inline-block ${isFront ? "hero-word-reveal" : ""}`}
                            style={isFront ? { animationDelay: `${80 + wIdx * 28}ms` } : undefined}
                          >
                            {word}
                          </span>
                        ))}
                      </h3>

                      <p
                        className={`relative mt-5 font-sans text-sm leading-relaxed text-[#F5F1E8]/80 sm:text-base ${isFront ? "hero-word-reveal" : ""}`}
                        style={isFront ? { animationDelay: "650ms" } : undefined}
                      >
                        {story.excerpt}
                      </p>

                      <dl className="relative mt-8 grid grid-cols-3 gap-4 py-5">
                        {/* Drawn dividers */}
                        <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-px origin-left bg-white/15 ${isFront ? "hero-accent-sweep" : ""}`} style={{ animationDelay: "700ms" }} />
                        <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-px origin-right bg-white/15 ${isFront ? "hero-accent-sweep" : ""}`} style={{ animationDelay: "800ms" }} />
                        {story.highlights.map((stat, sIdx) => (
                          <div
                            key={stat.label}
                            className={isFront ? "hero-pillar-slide" : ""}
                            style={isFront ? { animationDelay: `${750 + sIdx * 120}ms` } : undefined}
                          >
                            <dt className="font-display text-xl font-bold text-[#FF8E01] tabular-nums sm:text-[1.7rem]">
                              <CountUpValue value={stat.value} run={isFront && hasEntered} />
                            </dt>
                            <dd className="mt-1 font-sans text-[11px] font-medium text-[#F5F1E8]/70 sm:text-xs">
                              {stat.label}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Controls */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
              <Link
                href="/contact"
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-[#FF8E01] px-7 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                <span
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
                <span className="relative z-10">Media Inquiry</span>
                <span aria-hidden="true" className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>

              <div className="flex items-center gap-4">
                {/* Pagination dots */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {NEWS_STORIES.map((story, idx) => (
                    <span
                      key={story.id}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        idx === activeIndex ? "w-7 bg-[#FF8E01]" : "w-1.5 bg-[#080132]/20"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous news story"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#080132]/15 bg-white text-[#080132] transition-all duration-300 hover:-translate-x-0.5 hover:border-[#080132] hover:bg-[#080132] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                {/* Next button wrapped in the auto-advance progress ring */}
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next news story"
                  className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#080132] text-white transition-all duration-300 hover:translate-x-0.5 hover:bg-[#FF8E01] hover:text-[#080132] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                >
                  <svg viewBox="0 0 48 48" aria-hidden="true" className="pointer-events-none absolute -inset-1 h-14 w-14 -rotate-90">
                    <circle cx="24" cy="24" r={RING_RADIUS} fill="none" stroke="rgba(8,1,50,0.12)" strokeWidth="2" />
                    {autoplay && (
                      <circle
                        key={`ring-${activeIndex}`}
                        cx="24"
                        cy="24"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="#FF8E01"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={RING_CIRCUMFERENCE}
                        className="news-ring-progress"
                        data-paused={isPaused}
                        style={{
                          animationDuration: `${STORY_DURATION_MS}ms`,
                          ["--ring-length" as string]: `${RING_CIRCUMFERENCE}`,
                        }}
                        onAnimationEnd={handleNext}
                      />
                    )}
                  </svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="relative h-4 w-4">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Headline ticker */}
      <div
        className={`relative z-10 mt-16 flex items-stretch overflow-hidden bg-[#080132] text-white transition-opacity delay-500 duration-1000 sm:mt-20 ${
          hasEntered ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="relative z-10 flex shrink-0 items-center gap-2 bg-[#FF8E01] px-5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#080132] sm:text-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#080132]" aria-hidden="true" />
          In the news
        </span>
        <div className="relative flex-1 overflow-hidden py-3.5" aria-hidden="true">
          <div className="gallery-marquee-left flex w-max" style={{ animationDuration: "70s" }}>
            {[...NEWS_STORIES, ...NEWS_STORIES].map((story, idx) => (
              <span key={`${story.id}-${idx}`} className="flex items-center gap-4 whitespace-nowrap px-6 text-sm">
                <span className="font-display text-base font-bold text-[#FF8E01]">{story.publication}</span>
                <span className="text-white/85">{story.headline}</span>
                <span className="text-[#f5447e]">&#10022;</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
