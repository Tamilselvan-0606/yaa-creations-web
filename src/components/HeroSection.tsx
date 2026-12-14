"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HeroBackdropCanvas } from "./HeroBackdropCanvas";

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

const TOTAL_TIMELINE_MS = 57933;
const SCENE_COUNT = 4;
const SCENE_DURATION_MS = TOTAL_TIMELINE_MS / SCENE_COUNT;
const ORBIT_RADIANS_PER_SEC = 0.38;
const TEXT_SLIDE_INTERVAL_MS = 3000;

const HERO_PILLARS = [
  {
    step: "01",
    label: "Custom Software Products",
    href: "/services#custom-software",
  },
  {
    step: "02",
    label: "Web Development",
    href: "/services#web-development",
  },
  {
    step: "03",
    label: "Mobile App Development",
    href: "/services#mobile-app",
  },
  {
    step: "04",
    label: "AI & ML Services",
    href: "/services#ai-ml",
  },
  {
    step: "05",
    label: "Maintenance & Support",
    href: "/services#maintenance-support",
  },
] as const;

const HERO_PRODUCTS = [
  { step: "01", label: "Yaa Connect", href: "/about#our-brands" },
  { step: "02", label: "Doc Mötez", href: "/about#our-brands" },
  { step: "03", label: "Doc DentQ", href: "/about#our-brands" },
  { step: "04", label: "Yaa Care", href: "/about#our-brands" },
  { step: "05", label: "TurfyLock", href: "/about#our-brands" },
  { step: "06", label: "Aarudam AI", href: "/about#our-brands" },
  { step: "07", label: "Yaa CRM", href: "/contact" },
] as const;

function HeroAnimatedList({
  slideKey,
  lead,
  connector,
  shimmerLine,
  items,
}: {
  slideKey: string;
  lead: string;
  connector: string;
  shimmerLine: string;
  items: readonly { step: string; label: string; href: string }[];
}) {
  return (
    <div key={slideKey}>
      <h1
        id="hero-heading"
        className="text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.25rem]"
      >
        <span className="hero-word-reveal block font-bold text-white">
          {lead}{" "}
          <span className="font-semibold text-slate-300/90">{connector}</span>
        </span>
        <span
          style={{ animationDelay: "110ms" }}
          className="hero-word-reveal hero-text-shimmer mt-1 block font-semibold sm:whitespace-nowrap"
        >
          {shimmerLine}
        </span>
      </h1>

      <div
        aria-hidden="true"
        style={{ animationDelay: "180ms" }}
        className="hero-accent-sweep mt-4 h-[2px] w-20 bg-gradient-to-r from-[#FF8E01] via-[#f5447e] to-transparent"
      />

      <ul className="mt-4 grid max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {items.map((item, idx) => (
          <li
            key={item.step}
            style={{ animationDelay: `${160 + idx * 65}ms` }}
            className="hero-pillar-slide"
          >
            <Link
              href={item.href}
              className="group inline-flex items-center gap-2.5 font-sans text-sm font-medium text-slate-200/90 transition-all duration-200 hover:translate-x-1 hover:text-[#FF8E01] sm:text-base"
            >
              <span className="font-display text-xs font-bold text-[#FF8E01]">
                {item.step}
              </span>
              <span
                aria-hidden="true"
                style={{ animationDelay: `${idx * 280}ms` }}
                className="service-dot-pulse h-1.5 w-1.5 rounded-full bg-[#FF8E01]/80 transition-transform duration-200 group-hover:scale-125"
              />
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface OrbitBrand {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  darkTile: boolean;
  imgClass: string;
}

const ORBIT_BRANDS: readonly OrbitBrand[] = [
  {
    id: "yaa-connect",
    name: "Yaa Connect - Your Trusted Partner in HRMS Solutions",
    src: "/images/image copy.png",
    width: 686,
    height: 194,
    darkTile: false,
    imgClass: "max-h-8 w-auto max-w-full object-contain sm:max-h-9",
  },
  {
    id: "turfy-lock",
    name: "Turfy Lock - Book. Play. Lock Your Turf",
    src: "/images/image copy 3.png",
    width: 1917,
    height: 867,
    darkTile: true,
    imgClass: "max-h-10 w-auto max-w-full object-contain sm:max-h-11",
  },
  {
    id: "docmotez",
    name: "DocMötez - Your Trusted Clinical Partner",
    src: "/images/image copy 2.png",
    width: 782,
    height: 214,
    darkTile: false,
    imgClass: "max-h-8 w-auto max-w-full object-contain sm:max-h-9",
  },
  {
    id: "aarudam-ai",
    name: "Aarudam AI - Align. Analyze. Achieve.",
    src: "/images/image copy 4.png",
    width: 993,
    height: 295,
    darkTile: true,
    imgClass: "max-h-8 w-auto max-w-full object-contain sm:max-h-9",
  },
  {
    id: "doc-dentq",
    name: "Doc DentQ - Digitize. Simplify. Smile",
    src: "/images/dental-new-logo-z5IYLXhF.png",
    width: 400,
    height: 400,
    darkTile: false,
    imgClass: "max-h-11 w-auto max-w-full object-contain sm:max-h-12",
  },
  {
    id: "yaa-care",
    name: "YAA Care",
    src: "/images/image copy 5.png",
    width: 888,
    height: 468,
    darkTile: true,
    imgClass: "max-h-10 w-auto max-w-full object-contain sm:max-h-11",
  },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [sceneIndex, setSceneIndex] = useState(0);
  const [textSlide, setTextSlide] = useState(0);
  const [orbitAngle, setOrbitAngle] = useState(0);
  const angleRef = useRef(0);

  const isPlaying = !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % SCENE_COUNT);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setTextSlide((prev) => (prev + 1) % 3);
    }, TEXT_SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isPlaying, textSlide]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.1);
      lastTime = now;
      angleRef.current =
        (angleRef.current + dt * ORBIT_RADIANS_PER_SEC) % (Math.PI * 2);
      setOrbitAngle(angleRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const stepAngle = (Math.PI * 2) / ORBIT_BRANDS.length;

  return (
    <section
      aria-labelledby="hero-heading"
      data-hero-paused={!isPlaying}
      className="relative flex min-h-[88dvh] w-full flex-col justify-center overflow-hidden bg-[#080132] py-16 lg:py-12"
    >
      <HeroBackdropCanvas isPlaying={isPlaying} sceneIndex={sceneIndex} />

      <span className="sr-only">
        An animated hero showcase is {isPlaying ? "playing" : "paused"}.
      </span>

      {/* Foreground split content & circular brand orbit over the animated backdrop */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Left column: 3-slide kinetic text carousel + CTAs */}
        <div className="hero-animate-enter lg:col-span-6">
          <div className="flex min-h-[275px] flex-col justify-center sm:min-h-[290px]">
            {textSlide === 0 && (
              <div key="slide-intro">
                <h1
                  id="hero-heading"
                  className="text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.25rem]"
                >
                  <span className="hero-word-reveal block font-bold text-white">
                    Ready to Build{" "}
                    <span className="font-semibold text-slate-300/90">Your</span>
                  </span>
                  <span
                    style={{ animationDelay: "110ms" }}
                    className="hero-word-reveal hero-text-shimmer mt-1 block font-semibold sm:whitespace-nowrap"
                  >
                    Next Software Product?
                  </span>
                </h1>

                <div
                  aria-hidden="true"
                  style={{ animationDelay: "180ms" }}
                  className="hero-accent-sweep mt-4 h-[2px] w-20 bg-gradient-to-r from-[#FF8E01] via-[#f5447e] to-transparent"
                />

                <p
                  style={{ animationDelay: "220ms" }}
                  className="hero-word-reveal mt-4 max-w-lg text-base leading-relaxed text-slate-200/85 sm:text-lg lg:text-xl"
                >
                  Let&apos;s discuss how Yaa Creations can engineer scalable web,
                  mobile, and cloud software for your business.
                </p>
              </div>
            )}

            {textSlide === 1 && (
              <HeroAnimatedList
                key="slide-pillars"
                slideKey="slide-pillars"
                lead="Five Pillars"
                connector="of"
                shimmerLine="Our Engineering Craft"
                items={HERO_PILLARS}
              />
            )}

            {textSlide === 2 && (
              <HeroAnimatedList
                key="slide-products"
                slideKey="slide-products"
                lead="Seven Products"
                connector="of"
                shimmerLine="Our Company Strength"
                items={HERO_PRODUCTS}
              />
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-[4px] border border-[#FF8E01]/55 bg-[#0e0345]/90 px-8 font-display text-base font-bold tracking-normal text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF8E01] hover:bg-[#FF8E01]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] sm:text-lg"
            >
              Start a project
            </Link>

            <Link
              href="/services"
              className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-8 font-display text-base font-bold tracking-normal text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] sm:text-lg"
            >
              <span
                aria-hidden="true"
                className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <span className="relative z-10">Explore our services</span>
            </Link>
          </div>
        </div>

        {/* Right column: Center Yaa Creations logo with 6 brand logos orbiting in a circle */}
        <div
          className="hero-animate-enter flex items-center justify-center lg:col-span-6 lg:justify-end"
          style={{ animationDelay: "120ms" }}
        >
          <div className="relative flex h-[340px] w-[340px] items-center justify-center [--orbit-r:124px] sm:h-[470px] sm:w-[470px] sm:[--orbit-r:172px]">
            {/* Ambient radial glow & expanding core ripple */}
            <div
              aria-hidden="true"
              className="logo-aura-pulse pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.32)_0%,rgba(245,68,126,0.16)_50%,transparent_75%)] blur-2xl sm:h-80 sm:w-80"
            />
            <div
              aria-hidden="true"
              className="about-core-ripple pointer-events-none absolute h-36 w-36 rounded-full border border-[#FF8E01]/45 sm:h-44 sm:w-44"
            />

            {/* Outer dashed & inner counter-rotating circular orbit rings */}
            <div
              aria-hidden="true"
              className="about-orbit-spin pointer-events-none absolute h-[236px] w-[236px] rounded-full border border-dashed border-[#FF8E01]/35 sm:h-[344px] sm:w-[344px]"
            />
            <div
              aria-hidden="true"
              className="about-orbit-reverse pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-[#f5447e]/20 sm:h-[416px] sm:w-[416px]"
            />

            {/* Dynamic rotating spoke beams connecting center hub to the 6 orbiting brands */}
            <svg
              viewBox="-235 -235 470 470"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {ORBIT_BRANDS.map((brand, idx) => {
                const theta = orbitAngle + idx * stepAngle - Math.PI / 2;
                const x = Math.cos(theta) * 172;
                const y = Math.sin(theta) * 172;
                return (
                  <g key={`spoke-${brand.id}`}>
                    <line
                      x1="0"
                      y1="0"
                      x2={x}
                      y2={y}
                      stroke="rgba(255, 142, 1, 0.28)"
                      strokeWidth="1.2"
                      strokeDasharray="5 5"
                      className="about-beam-flow"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="3.5"
                      fill="#FF8E01"
                      fillOpacity="0.85"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Center Yaa Creations emblem */}
            <div className="logo-float-breathe relative z-20 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-[#FF8E01]/80 bg-white p-3.5 shadow-[0_0_45px_rgba(255,142,1,0.38)] sm:h-40 sm:w-40 sm:p-4">
              <div
                aria-hidden="true"
                className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01]/25 to-transparent"
              />
              <Image
                src="/images/image.png"
                alt="Yaa Creations - We Make IT Happen"
                width={5288}
                height={1644}
                priority
                className="relative z-10 h-auto w-full object-contain"
              />
            </div>

            {/* 6 Orbiting Brand Logos revolving in a smooth circle */}
            {ORBIT_BRANDS.map((brand, idx) => {
              const theta = orbitAngle + idx * stepAngle - Math.PI / 2;
              const cos = Math.cos(theta);
              const sin = Math.sin(theta);

              return (
                <div
                  key={brand.id}
                  style={{
                    transform: `translate3d(calc(${cos.toFixed(4)} * var(--orbit-r)), calc(${sin.toFixed(4)} * var(--orbit-r)), 0)`,
                  }}
                  className="absolute z-30 will-change-transform"
                >
                  <div
                    className={`flex h-12 w-24 items-center justify-center rounded-full border px-2.5 py-1.5 shadow-xl transition-transform duration-300 hover:scale-110 hover:border-[#FF8E01] sm:h-16 sm:w-32 sm:px-3.5 ${
                      brand.darkTile
                        ? "border-[#FF8E01]/45 bg-[#0e044a]/95 shadow-black/50"
                        : "border-[#080132]/15 bg-white shadow-black/35"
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
