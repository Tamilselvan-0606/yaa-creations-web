"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { GalleryBackdropCanvas } from "./GalleryBackdropCanvas";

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

const GALLERY_PHOTOS = [
  {
    id: "celebration",
    src: "/images/image-4-768x576.png",
    width: 768,
    height: 576,
    alt: "Yaa Creations team celebrating festival traditions together at the office",
    caption: "Festival Celebrations",
    tag: "Studio Culture",
  },
  {
    id: "team",
    src: "/images/Yaa-Creations-600x450.jpeg",
    width: 600,
    height: 450,
    alt: "Yaa Creations engineering and product team group photo inside the office",
    caption: "Our Engineering Team",
    tag: "People & Craft",
  },
] as const;

export function GalleryBanner() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  return (
    <section
      aria-labelledby="gallery-banner-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative isolate w-full overflow-hidden bg-[#080132] px-6 py-16 text-white sm:px-10 sm:py-20 lg:py-24"
    >
      {/* Flowing silk light ribbons, camera bokeh orbs, and studio light motes */}
      <GalleryBackdropCanvas />

      <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Spacious, uncluttered Visual Stories intro */}
        <div className="relative pl-5 lg:col-span-5">
          {/* Smooth animated vertical accent rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-0 top-1 w-[2px] overflow-hidden bg-white/15"
          >
            <span className="gallery-rail-slide block h-20 w-full bg-gradient-to-b from-transparent via-[#FF8E01] to-transparent shadow-[0_0_12px_rgba(255,142,1,0.9)]" />
          </div>

          <div className="hero-animate-enter inline-flex items-center gap-2 rounded-[4px] border border-[#FF8E01]/45 bg-[#080132]/75 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01] backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF8E01]" />
            Visual Stories
          </div>

          <h1
            id="gallery-banner-heading"
            className="hero-animate-enter mt-5 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl"
            style={{ animationDelay: "90ms" }}
          >
            Life &amp; Moments at{" "}
            <span className="text-[#FF8E01]">Yaa Creations</span>
          </h1>

          <p
            className="hero-animate-enter mt-5 max-w-md text-sm leading-relaxed text-[#F5F1E8]/85 sm:text-base"
            style={{ animationDelay: "180ms" }}
          >
            Behind every product we engineer is a collaborative team celebrating
            milestones, traditions, and shared craft together.
          </p>

          {/* Interactive photo switcher with live story progress bar */}
          <div
            className="hero-animate-enter mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "260ms" }}
          >
            {GALLERY_PHOTOS.map((photo, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-[4px] border px-5 font-display text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
                    isActive
                      ? "border-[#FF8E01] bg-[#FF8E01] text-[#080132] shadow-lg shadow-[#FF8E01]/25"
                      : "border-[#FF8E01]/45 bg-[#080132]/75 text-white backdrop-blur-sm hover:border-[#FF8E01] hover:bg-[#FF8E01]/15"
                  }`}
                >
                  <span>0{idx + 1}</span>
                  <span>{photo.caption}</span>
                  {isActive && !isPaused && !prefersReducedMotion && (
                    <span
                      key={`progress-${activeIndex}`}
                      aria-hidden="true"
                      className="gallery-story-progress absolute bottom-0 left-0 right-0 h-[3px] bg-[#080132]/45"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Animated dual-photo interactive showcase */}
        <div className="lg:col-span-7">
          <div className="relative mx-auto max-w-[600px] pb-6 pr-4 pt-3 sm:pb-8 sm:pr-7">
            {/* Breathing camera viewfinder brackets framing the photo stage */}
            <div
              aria-hidden="true"
              className="gallery-focus-pulse pointer-events-none absolute -inset-2 z-30"
            >
              <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-[#FF8E01]" />
              <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-[#FF8E01]" />
              <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#FF8E01]" />
              <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-[#FF8E01]" />
            </div>

            <div className="relative aspect-[4/3] w-full">
              {GALLERY_PHOTOS.map((photo, idx) => {
                const isFront = idx === activeIndex;

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Focus on ${photo.caption}`}
                    className={`group absolute inset-0 overflow-hidden rounded-[4px] border text-left shadow-2xl transition-all duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8E01] ${
                      isFront
                        ? "z-20 translate-x-0 translate-y-0 scale-100 border-[#FF8E01]/80 opacity-100 shadow-black/55"
                        : "z-10 translate-x-4 translate-y-4 scale-[0.94] border-white/20 opacity-65 shadow-black/40 hover:opacity-85 sm:translate-x-7 sm:translate-y-6"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      preload
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className={`h-full w-full object-cover object-top transition-transform duration-700 ${
                        isFront ? "gallery-ken-burns" : "scale-100"
                      }`}
                    />

                    {/* Subtle bottom caption gradient */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#080132]/90 via-[#080132]/40 to-transparent px-4 pb-3.5 pt-10">
                      <div>
                        <span className="block font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF8E01]">
                          {photo.tag}
                        </span>
                        <span className="block font-display text-base font-bold text-white sm:text-lg">
                          {photo.caption}
                        </span>
                      </div>
                      <span className="rounded-[4px] border border-[#FF8E01]/50 bg-[#080132]/80 px-2.5 py-1 font-display text-xs font-bold text-[#FF8E01]">
                        0{idx + 1} / 0{GALLERY_PHOTOS.length}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom warm #FF8E01 hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-[#FF8E01]/60 to-transparent"
      />
    </section>
  );
}
