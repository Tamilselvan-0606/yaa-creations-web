"use client";

import Link from "next/link";
import { useEffect, useRef, type MouseEvent, type RefObject } from "react";
import { useInView } from "./useInView";
import { usePrefersReducedMotion } from "./useScrollProgress";

type IndustryIcon =
  | "health"
  | "finance"
  | "retail"
  | "education"
  | "logistics"
  | "hospitality"
  | "realestate";

const INDUSTRIES: { name: string; icon: IndustryIcon; examples: string }[] = [
  { name: "Healthcare", icon: "health", examples: "Clinic management, telemedicine and patient records" },
  { name: "Finance & Banking", icon: "finance", examples: "Mobile banking, investment platforms and secure payments" },
  { name: "Retail & E-commerce", icon: "retail", examples: "Online stores, inventory and customer engagement" },
  { name: "Education", icon: "education", examples: "Learning platforms, student portals and assessments" },
  { name: "Logistics", icon: "logistics", examples: "Shipment tracking, fleet and warehouse management" },
  { name: "Hospitality", icon: "hospitality", examples: "Booking engines, guest services and venue management" },
  { name: "Real Estate", icon: "realestate", examples: "Property listings, CRM and virtual tours" },
];

function IndustryGlyph({ icon }: { icon: IndustryIcon }) {
  const common = {
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-8 w-8",
    "aria-hidden": true,
  };

  switch (icon) {
    case "health":
      return (
        <svg {...common}>
          <path d="M14 24s-9-5.3-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.7-9 12-9 12Z" />
          <path d="M9 14h3l1.5-3 2 6 1.5-3h2" />
        </svg>
      );
    case "finance":
      return (
        <svg {...common}>
          <path d="M4 11 14 5l10 6" />
          <path d="M6 11v9M11 11v9M17 11v9M22 11v9" />
          <path d="M4 23h20" />
        </svg>
      );
    case "retail":
      return (
        <svg {...common}>
          <path d="M5 8h18l-1.6 10.5a2 2 0 0 1-2 1.5H8.6a2 2 0 0 1-2-1.5L5 8Z" />
          <path d="M10 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    case "education":
      return (
        <svg {...common}>
          <path d="m3 11 11-5 11 5-11 5-11-5Z" />
          <path d="M8 13.5V19c3.5 2.5 8.5 2.5 12 0v-5.5" />
          <path d="M25 11v6" />
        </svg>
      );
    case "logistics":
      return (
        <svg {...common}>
          <path d="M3 7h13v11H3zM16 11h5l3 4v3h-8" />
          <circle cx="8" cy="20" r="2" />
          <circle cx="20" cy="20" r="2" />
        </svg>
      );
    case "hospitality":
      return (
        <svg {...common}>
          <path d="M4 20h20M6 20a8 8 0 0 1 16 0" />
          <path d="M14 9V7M12 7h4" />
        </svg>
      );
    case "realestate":
      return (
        <svg {...common}>
          <path d="M4 13 14 5l10 8" />
          <path d="M7 11v12h14V11" />
          <path d="M12 23v-6h4v6" />
        </svg>
      );
  }
}

function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
}

/**
 * Scroll-linked "deal": cards start gathered as a fanned deck at the centre
 * of the grid and fly out one after another to their own cells. Transforms
 * are written straight to the DOM each frame (no React re-render).
 */
const PIN_TOP = 0.16; // sticky top of the grid, as a fraction of the viewport
const PIN_DISTANCE = 0.6; // scroll distance (in viewports) over which the cards are dealt; the pin lasts 0.75

function useDealFromDeck(
  pinRef: RefObject<HTMLDivElement | null>,
  gridRef: RefObject<HTMLDivElement | null>
) {
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const pin = pinRef.current;
    const grid = gridRef.current;
    if (!pin || !grid || reduceMotion) return;
    const desktop = window.matchMedia("(min-width: 1024px)");

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const cards = Array.from(grid.querySelectorAll<HTMLElement>("[data-deal]")).filter(
        (card) => card.offsetParent !== null
      );
      const n = cards.length;
      if (n === 0) return;

      // Only desktop pins the grid; smaller screens show the plain grid.
      if (!desktop.matches) {
        cards.forEach((card) => {
          card.style.transform = "";
          card.style.zIndex = "";
          card.dataset.landed = "true";
        });
        return;
      }

      const vh = window.innerHeight;
      const top = pin.getBoundingClientRect().top;
      // 0 the moment the grid pins, 1 after PIN_DISTANCE viewports of scrolling.
      const p = Math.min(Math.max((vh * PIN_TOP - top) / (vh * PIN_DISTANCE), 0), 1);

      const cx = grid.clientWidth / 2;
      const cy = grid.clientHeight / 2;
      const stagger = 0.07;
      const window_ = 1 - (n - 1) * stagger;

      cards.forEach((card, k) => {
        const t = Math.min(Math.max((p - k * stagger) / window_, 0), 1);
        const e = 1 - Math.pow(1 - t, 3);
        const spread = k - (n - 1) / 2;
        const dx = cx - (card.offsetLeft + card.offsetWidth / 2) + spread * 10;
        const dy = cy - (card.offsetTop + card.offsetHeight / 2);
        const rot = spread * 5;
        const inv = 1 - e;
        card.style.transform = `translate3d(${dx * inv}px, ${dy * inv}px, 0) rotate(${rot * inv}deg) scale(${0.84 + 0.16 * e})`;
        card.style.zIndex = e >= 1 ? "" : String(n - k);
        card.dataset.landed = e >= 1 ? "true" : "false";
      });
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      grid.querySelectorAll<HTMLElement>("[data-deal]").forEach((card) => {
        card.style.transform = "";
        card.style.zIndex = "";
        card.dataset.landed = "true";
      });
    };
  }, [pinRef, gridRef, reduceMotion]);
}

export function HomeIndustriesSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.12);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  useDealFromDeck(pinRef, gridRef);
  const marqueeItems = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-industries-heading"
      className="relative isolate w-full overflow-clip bg-white py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Industries we serve
          </p>
          <h2
            id="home-industries-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.6rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Domain knowledge across <span className="text-[#FF8E01]">seven sectors.</span>
          </h2>
          <p
            className={`mt-4 text-sm leading-relaxed text-[#080132]/70 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            We learn how your industry works before we write a line of code, so the
            software fits the rules, the workflows and the people who use it.
          </p>
        </div>
      </div>

      {/* Infinite marquee band */}
      <div
        aria-hidden="true"
        className={`relative mt-12 bg-[#080132] py-4 transition-opacity duration-1000 ${
          inView ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex w-max gallery-marquee-left">
          {marqueeItems.map((industry, idx) => (
            <span
              key={`${industry.name}-${idx}`}
              className="flex items-center gap-6 px-6 font-display text-xl font-bold whitespace-nowrap text-white sm:text-2xl"
            >
              {industry.name}
              <span className="text-[#FF8E01]">&#10022;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Industry cards: dealt from a deck as you scroll */}
      <div
        ref={pinRef}
        className="relative z-10 mx-auto mt-14 max-w-[1160px] px-4 sm:px-8"
      >
        <div
          ref={gridRef}
          className="relative grid gap-4 motion-safe:lg:sticky motion-safe:lg:top-[16vh] sm:grid-cols-2 lg:grid-cols-4"
        >
          {INDUSTRIES.map((industry, idx) => (
            <div
              key={industry.name}
              data-deal
              className={`deal-card ${idx === INDUSTRIES.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <article
                onMouseMove={trackSpotlight}
                className="expertise-spotlight-card group relative h-full overflow-hidden rounded-[8px] border border-[#080132]/10 bg-[#F5F1E8] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF8E01]/50 hover:shadow-xl hover:shadow-[#080132]/10"
              >
                <span aria-hidden="true" className="deal-bar absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#FF8E01] to-[#f5447e]" />
                <div className="relative z-10">
                  <span className="deal-icon inline-block">
                    <span className="flex h-14 w-14 items-center justify-center rounded-[8px] bg-[#080132] text-[#FF8E01] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <IndustryGlyph icon={industry.icon} />
                    </span>
                  </span>
                  <h3 className="mt-5 text-xl text-[#080132]">{industry.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#080132]/70">{industry.examples}</p>
                </div>
              </article>
            </div>
          ))}

          {/* CTA tile completing the grid (desktop) */}
          <div data-deal className="deal-card hidden lg:block">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[8px] bg-gradient-to-br from-[#FF8E01] to-[#f5447e] p-6 text-white">
              <span
                aria-hidden="true"
                className="about-core-ripple absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-white/40"
              />
              <h3 className="relative text-2xl leading-snug text-white">Don&apos;t see your industry?</h3>
              <Link
                href="/contact"
                className="group relative mt-6 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-white"
              >
                Talk to us <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </article>
          </div>
        </div>

        {/* Scroll room for the pinned deal. Must be content (not padding):
            a sticky element can only travel within its parent's content box. */}
        <div aria-hidden="true" className="hidden h-[75vh] motion-safe:lg:block" />
      </div>
    </section>
  );
}
