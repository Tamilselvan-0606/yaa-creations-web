"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface BrandLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  darkTile: boolean;
  imgClass: string;
}

const LIGHT_TILE_BRANDS: BrandLogo[] = [
  {
    id: "yaa-connect",
    name: "Yaa Connect - Your Trusted Partner in HRMS Solutions",
    src: "/images/image copy.png",
    width: 686,
    height: 194,
    darkTile: false,
    imgClass: "max-h-11 w-auto max-w-full object-contain",
  },
  {
    id: "docmotez",
    name: "DocMötez - Your Trusted Clinical Partner",
    src: "/images/image copy 2.png",
    width: 782,
    height: 214,
    darkTile: false,
    imgClass: "max-h-11 w-auto max-w-full object-contain",
  },
  {
    id: "doc-dentq",
    name: "Doc DentQ - Digitize. Simplify. Smile",
    src: "/images/dental-new-logo-z5IYLXhF.png",
    width: 400,
    height: 400,
    darkTile: false,
    imgClass: "max-h-[72px] w-auto max-w-full object-contain",
  },
];

const DARK_TILE_BRANDS: BrandLogo[] = [
  {
    id: "turfy-lock",
    name: "Turfy Lock - Book. Play. Lock Your Turf",
    src: "/images/image copy 3.png",
    width: 1917,
    height: 867,
    darkTile: true,
    imgClass: "max-h-14 w-auto max-w-full object-contain",
  },
  {
    id: "aarudam-ai",
    name: "Aarudam AI - Align. Analyze. Achieve.",
    src: "/images/image copy 4.png",
    width: 993,
    height: 295,
    darkTile: true,
    imgClass: "max-h-11 w-auto max-w-full object-contain",
  },
  {
    id: "yaa-care",
    name: "YAA Care",
    src: "/images/image copy 5.png",
    width: 888,
    height: 468,
    darkTile: true,
    imgClass: "max-h-14 w-auto max-w-full object-contain",
  },
];

const ALL_BRANDS: BrandLogo[] = [...LIGHT_TILE_BRANDS, ...DARK_TILE_BRANDS];

function BrandTile({
  brand,
  delayMs,
  hasEntered,
}: {
  brand: BrandLogo;
  delayMs: number;
  hasEntered: boolean;
}) {
  return (
    <div
      style={{ transitionDelay: hasEntered ? `${delayMs}ms` : "0ms" }}
      className={`group flex h-20 items-center justify-center rounded-[4px] border px-4 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] ${
        brand.darkTile
          ? "border-[#080132]/25 bg-[#080132] shadow-md shadow-[#080132]/20 hover:border-[#FF8E01]"
          : "border-[#080132]/12 bg-white shadow-sm shadow-[#080132]/8 hover:border-[#FF8E01]"
      } ${
        hasEntered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <Image
        src={brand.src}
        alt={brand.name}
        width={brand.width}
        height={brand.height}
        className={brand.imgClass}
      />
    </div>
  );
}

export function OurBrandsSection() {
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
      id="our-brands"
      ref={sectionRef}
      aria-labelledby="our-brands-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* Subtle warm radial glow on #080132 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        {/* Section Heading */}
        <div
          className={`mb-10 text-center transition-all duration-700 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="our-brands-heading"
            className="text-3xl font-bold tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]"
          >
            Our Brands
          </h2>
        </div>

        <div className="relative flex flex-col lg:block">
          {/* Main light ivory #F5F1E8 brand suite container */}
          <div
            className={`relative overflow-hidden rounded-[4px] border border-[#FF8E01]/25 bg-[#F5F1E8] px-7 py-12 text-[#080132] shadow-2xl shadow-black/35 transition-all duration-700 sm:px-12 sm:py-16 lg:w-[82%] lg:pr-44 ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.14)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative z-10">
              <p className="max-w-xl font-sans text-base leading-relaxed text-[#080132]/85 sm:text-lg">
                Transform the way you work with a specialized suite of digital
                products crafted by Yaa Creations across industries.
              </p>

              {/* 6 Brand Logos arranged in a symmetric 3 x 2 grid */}
              <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ALL_BRANDS.map((brand, idx) => (
                  <BrandTile
                    key={brand.id}
                    brand={brand}
                    delayMs={idx * 70}
                    hasEntered={hasEntered}
                  />
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-[4px] bg-[#FF8E01] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:bg-[#ff9e22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8E01] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1E8] sm:text-base"
                >
                  Explore Our Brands
                </Link>
              </div>
            </div>
          </div>

          {/* Overlapping white Yaa Creations brand card */}
          <div
            className={`relative z-20 mt-6 flex flex-col items-center justify-center rounded-[4px] border border-[#080132]/10 bg-white px-8 py-10 text-center shadow-2xl shadow-[#080132]/15 transition-all duration-700 delay-200 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[330px] lg:-translate-y-1/2 lg:py-14 ${
              hasEntered
                ? "translate-x-0 opacity-100"
                : "translate-x-6 opacity-0"
            }`}
          >
            <div className="group relative flex items-center justify-center py-2">
              <div
                aria-hidden="true"
                className="logo-aura-pulse pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.26)_0%,rgba(8,1,50,0.08)_52%,transparent_76%)] blur-xl"
              />
              <div className="logo-float-breathe relative overflow-hidden rounded-[4px] px-2 py-1 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="/images/image.png"
                  alt="Yaa Creations - We Make IT Happen"
                  width={5288}
                  height={1644}
                  className="relative h-14 w-auto object-contain sm:h-16"
                />
                <div
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />
              </div>
            </div>
            <p className="mt-5 font-display text-xl font-bold text-[#080132] sm:text-2xl">
              Your Vision, Powered By Our Craft.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
