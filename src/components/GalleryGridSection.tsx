"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GalleryBackdropCanvas } from "./GalleryBackdropCanvas";
import { ServiceSectionBackdropCanvas } from "./ServiceSectionBackdropCanvas";

interface GalleryImageItem {
  id: number;
  src: string;
  width: number;
  height: number;
  alt: string;
}

const GALLERY_IMAGES: GalleryImageItem[] = [
  { id: 1, src: "/images/gallery-img-1.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 1" },
  { id: 2, src: "/images/gallery-img-2.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 2" },
  { id: 3, src: "/images/gallery-img-3.jpg", width: 768, height: 768, alt: "Yaa Creations gallery moment 3" },
  { id: 4, src: "/images/gallery-img-4.jpg", width: 768, height: 576, alt: "Yaa Creations gallery moment 4" },
  { id: 5, src: "/images/gallery-img-5.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 5" },
  { id: 6, src: "/images/gallery-img-6.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 6" },
  { id: 7, src: "/images/gallery-img-7.jpeg", width: 600, height: 450, alt: "Yaa Creations gallery moment 7" },
  { id: 8, src: "/images/gallery-img-8.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 8" },
  { id: 9, src: "/images/gallery-img-9.jpeg", width: 600, height: 338, alt: "Yaa Creations gallery moment 9" },
  { id: 10, src: "/images/gallery-img-10.jpeg", width: 600, height: 450, alt: "Yaa Creations gallery moment 10" },
  { id: 11, src: "/images/gallery-img-11.jpeg", width: 768, height: 1024, alt: "Yaa Creations gallery moment 11" },
  { id: 12, src: "/images/gallery-img-12.jpeg", width: 768, height: 1024, alt: "Yaa Creations gallery moment 12" },
  { id: 13, src: "/images/gallery-img-13.jpg", width: 768, height: 1013, alt: "Yaa Creations gallery moment 13" },
  { id: 14, src: "/images/gallery-img-14.jpeg", width: 768, height: 1024, alt: "Yaa Creations gallery moment 14" },
  { id: 15, src: "/images/gallery-img-15.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 15" },
  { id: 16, src: "/images/gallery-img-16.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 16" },
  { id: 17, src: "/images/gallery-img-17.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 17" },
  { id: 18, src: "/images/gallery-img-18.jpg", width: 768, height: 768, alt: "Yaa Creations gallery moment 18" },
  { id: 19, src: "/images/gallery-img-19.jpeg", width: 600, height: 450, alt: "Yaa Creations gallery moment 19" },
  { id: 20, src: "/images/gallery-img-20.jpeg", width: 768, height: 576, alt: "Yaa Creations gallery moment 20" },
];

const REEL_TOP = GALLERY_IMAGES.slice(0, 10);
const REEL_BOTTOM = GALLERY_IMAGES.slice(10, 20);

function AnimatedPhotoTile({
  photo,
  index,
  onSelect,
}: {
  photo: GalleryImageItem;
  index: number;
  onSelect: (index: number) => void;
}) {
  const tileRef = useRef<HTMLButtonElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = tileRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      ref={tileRef}
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`Open ${photo.alt}`}
      style={{
        transitionDelay: visible ? `${(index % 4) * 70}ms` : "0ms",
      }}
      className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] text-left shadow-xl shadow-black/40 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] [@media(pointer:fine)]:cursor-none ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-6 scale-[0.96] opacity-0"
      }`}
    >
      <div className="relative h-full w-full overflow-hidden">
        <div
          style={{ animationDelay: `${(index % 5) * -2.2}s` }}
          className="service-image-drift relative h-full w-full"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />
        </div>

        {/* Light sheen glint on hover */}
        <div
          aria-hidden="true"
          className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Animated viewfinder corner brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#FF8E01] opacity-0 transition-all duration-300 group-hover:left-3 group-hover:top-3 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#FF8E01] opacity-0 transition-all duration-300 group-hover:bottom-3 group-hover:right-3 group-hover:opacity-100"
        />
      </div>
    </button>
  );
}

export function GalleryGridSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleSelectPhoto = (index: number) => {
    setSelectedIndex(index);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const activePhoto =
    selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

  return (
    <>
      {/* Top Ivory #F5F1E8 section: Studio & Team Gallery + Kinetic Marquee Reels */}
      <section
        aria-labelledby="gallery-grid-heading"
        className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-4 py-14 text-[#080132] sm:px-8 sm:py-20"
      >
        {/* Animated geometric & floating node backdrop */}
        <ServiceSectionBackdropCanvas theme="light" variant={2} />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          {/* Section header */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#080132]/15 pb-5">
            <div>
              <div className="inline-flex items-center gap-2">
                <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01]">
                  Moments &amp; Memories
                </span>
              </div>
              <h2
                id="gallery-grid-heading"
                className="mt-1.5 text-3xl font-bold tracking-tight text-[#080132] sm:text-4xl"
              >
                Studio &amp; Team Gallery
              </h2>
            </div>
            <span className="font-display text-sm font-bold tracking-wide text-[#080132]/75">
              {GALLERY_IMAGES.length} Captured Moments
            </span>
          </div>

          {/* Kinetic dual-reel photo marquee strip */}
          <div className="mt-8 space-y-3 overflow-hidden">
            {/* Top reel flowing left */}
            <div className="group/marquee relative overflow-hidden">
              <div className="gallery-marquee-left flex w-max gap-3 group-hover/marquee:[animation-play-state:paused]">
                {[...REEL_TOP, ...REEL_TOP].map((photo, copyIdx) => {
                  const origIdx = copyIdx % REEL_TOP.length;
                  return (
                    <button
                      key={`top-${photo.id}-${copyIdx}`}
                      type="button"
                      onClick={() => handleSelectPhoto(origIdx)}
                      aria-label={`Open ${photo.alt}`}
                      className="group relative h-24 w-36 shrink-0 overflow-hidden rounded-[4px] shadow-sm transition-transform duration-300 hover:scale-[1.04] [@media(pointer:fine)]:cursor-none sm:h-28 sm:w-44"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="176px"
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom reel flowing right */}
            <div className="group/marquee relative overflow-hidden">
              <div className="gallery-marquee-right flex w-max gap-3 group-hover/marquee:[animation-play-state:paused]">
                {[...REEL_BOTTOM, ...REEL_BOTTOM].map((photo, copyIdx) => {
                  const origIdx = 10 + (copyIdx % REEL_BOTTOM.length);
                  return (
                    <button
                      key={`bot-${photo.id}-${copyIdx}`}
                      type="button"
                      onClick={() => handleSelectPhoto(origIdx)}
                      aria-label={`Open ${photo.alt}`}
                      className="group relative h-24 w-36 shrink-0 overflow-hidden rounded-[4px] shadow-sm transition-transform duration-300 hover:scale-[1.04] [@media(pointer:fine)]:cursor-none sm:h-28 sm:w-44"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="176px"
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Dark #080132 section: Even uniform animated photo grid */}
      <section
        aria-labelledby="gallery-captured-heading"
        className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-14 text-white sm:px-8 sm:py-20"
      >
        {/* Flowing silk light ribbons, camera bokeh orbs, and studio light motes */}
        <GalleryBackdropCanvas />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <div className="inline-flex items-center gap-2">
                <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01]">
                  Life at Yaa Creations
                </span>
              </div>
              <h3
                id="gallery-captured-heading"
                className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Captured Moments
              </h3>
            </div>
            <span className="font-sans text-xs font-medium text-[#F5F1E8]/70 sm:text-sm">
              Click any photo to view full size
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_IMAGES.map((photo, idx) => (
              <AnimatedPhotoTile
                key={photo.id}
                photo={photo}
                index={idx}
                onSelect={handleSelectPhoto}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080132]/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="hero-animate-enter relative flex max-h-[92vh] max-w-5xl flex-col items-center gap-4"
          >
            {/* Main enlarged image */}
            <div className="relative overflow-hidden rounded-[4px] shadow-2xl">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                sizes="90vw"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            {/* Prev / Counter / Next / Close controls */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_IMAGES.length) %
                      GALLERY_IMAGES.length
                  )
                }
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-[#FF8E01]/60 bg-[#080132] px-5 font-display text-sm font-bold text-white transition-colors hover:bg-[#FF8E01] hover:text-[#080132] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                Previous
              </button>
              <span className="font-display text-sm font-bold tracking-wider text-[#F5F1E8]/85">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {GALLERY_IMAGES.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length)
                }
                className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#FF8E01] px-6 font-display text-sm font-bold text-[#080132] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                Next
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-white/25 bg-white/10 px-4 font-display text-sm font-bold text-white transition-colors hover:border-[#FF8E01] hover:text-[#FF8E01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
