"use client";

import { useEffect, useRef, useState } from "react";

function IndiaFlagIcon() {
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      className="h-6 w-9 shrink-0 rounded-[2px] ring-1 ring-white/20"
    >
      <rect width="60" height="13.33" y="0" fill="#FF9933" />
      <rect width="60" height="13.34" y="13.33" fill="#FFFFFF" />
      <rect width="60" height="13.33" y="26.67" fill="#138808" />
      <circle
        cx="30"
        cy="20"
        r="4.6"
        fill="none"
        stroke="#000080"
        strokeWidth="0.9"
      />
      <circle cx="30" cy="20" r="0.9" fill="#000080" />
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = (idx * 30 * Math.PI) / 180;
        const x1 = 30 + Math.cos(angle) * 4.4;
        const y1 = 20 + Math.sin(angle) * 4.4;
        const x2 = 30 - Math.cos(angle) * 4.4;
        const y2 = 20 - Math.sin(angle) * 4.4;
        return (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#000080"
            strokeWidth="0.45"
          />
        );
      })}
    </svg>
  );
}

function CanadaFlagIcon() {
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      className="h-6 w-9 shrink-0 rounded-[2px] ring-1 ring-white/20"
    >
      <rect width="15" height="40" x="0" fill="#D80621" />
      <rect width="30" height="40" x="15" fill="#FFFFFF" />
      <rect width="15" height="40" x="45" fill="#D80621" />
      <path
        d="M30 8.5 32.1 13.6 36.2 12.6 34.7 17.5 38.8 16.5 37.8 19.3 40.5 20.6 36.4 23.6 37.1 25.8 31.2 25.1 31.2 31.5 28.8 31.5 28.8 25.1 22.9 25.8 23.6 23.6 19.5 20.6 22.2 19.3 21.2 16.5 25.3 17.5 23.8 12.6 27.9 13.6Z"
        fill="#D80621"
      />
    </svg>
  );
}

function SingaporeFlagIcon() {
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      className="h-6 w-9 shrink-0 rounded-[2px] ring-1 ring-white/20"
    >
      <rect width="60" height="20" y="0" fill="#EF3340" />
      <rect width="60" height="20" y="20" fill="#FFFFFF" />
      <circle cx="14.5" cy="10" r="5.5" fill="#FFFFFF" />
      <circle cx="16.4" cy="10" r="4.8" fill="#EF3340" />
      <circle cx="19" cy="6.8" r="1.1" fill="#FFFFFF" />
      <circle cx="22.5" cy="9.2" r="1.1" fill="#FFFFFF" />
      <circle cx="21.2" cy="13.2" r="1.1" fill="#FFFFFF" />
      <circle cx="16.8" cy="13.2" r="1.1" fill="#FFFFFF" />
      <circle cx="15.5" cy="9.2" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-8 w-9 shrink-0">
      <polygon
        points="4,30 16,24 32,29 44,23 44,39 32,44 16,39 4,44"
        fill="#E6EEF5"
      />
      <polygon points="16,24 32,29 32,44 16,39" fill="#D5E3EE" />
      <path
        d="M6 34 L16 30 L32 36 L42 30"
        fill="none"
        stroke="#FF8E01"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M12 27 L20 39"
        fill="none"
        stroke="#138808"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24 6C18.5 6 14 10.4 14 15.8c0 6.9 10 17.2 10 17.2s10-10.3 10-17.2C34 10.4 29.5 6 24 6Z"
        fill="#E11D48"
      />
      <circle cx="24" cy="15.5" r="3.8" fill="#FFFFFF" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#FF8E01] transition-transform duration-200 group-hover:scale-110"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#FF8E01] transition-transform duration-200 group-hover:scale-110"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function GlobalLocationsSection() {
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
      aria-labelledby="global-locations-heading"
      className="relative z-10 w-full px-4 pb-12 pt-14 text-white sm:px-8 sm:pb-16 sm:pt-20"
    >
      <div className="mx-auto max-w-[960px] border-b border-white/15 pb-12 sm:pb-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial intro */}
          <div
            className={`lg:col-span-5 transition-all duration-700 ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="inline-flex items-center gap-2">
              <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01]">
                Reach Us Worldwide
              </span>
            </div>

            <h2
              id="global-locations-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Our Global Presence
            </h2>

            <div
              aria-hidden="true"
              style={{ transitionDelay: hasEntered ? "80ms" : "0ms" }}
              className={`mt-3 h-[2px] w-14 origin-left bg-[#FF8E01] transition-transform duration-700 ease-out ${
                hasEntered ? "scale-x-100" : "scale-x-0"
              }`}
            />

            <p className="mt-4 text-base leading-relaxed text-slate-300/85">
              From our registered headquarters and engineering center in India to
              dedicated sales desks in Canada and Singapore, connect directly
              with the team closest to your time zone.
            </p>

            {/* Minimal flag summary strip */}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5">
              <div className="flex items-center gap-2 transition-transform duration-200 hover:-translate-y-0.5">
                <IndiaFlagIcon />
                <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-200">
                  India
                </span>
              </div>
              <span className="text-[#FF8E01]">•</span>
              <div className="flex items-center gap-2 transition-transform duration-200 hover:-translate-y-0.5">
                <CanadaFlagIcon />
                <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-200">
                  Canada
                </span>
              </div>
              <span className="text-[#FF8E01]">•</span>
              <div className="flex items-center gap-2 transition-transform duration-200 hover:-translate-y-0.5">
                <SingaporeFlagIcon />
                <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-200">
                  Singapore
                </span>
              </div>
            </div>
          </div>

          {/* Right grouped editorial locations */}
          <div className="space-y-9 lg:col-span-7">
            {/* Group 1: India Offices */}
            <div
              className={`transition-all duration-700 delay-150 ${
                hasEntered
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FF8E01]">
                India Offices
              </p>

              <div className="mt-4 space-y-6 border-l-2 border-[#FF8E01] pl-5">
                <div className="transition-transform duration-300 hover:translate-x-1">
                  <div className="flex items-center gap-3">
                    <IndiaFlagIcon />
                    <h3 className="text-lg font-bold text-white">
                      Registered Office - India
                    </h3>
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-slate-200/85">
                    No.108 Marutham Paradise Apartment, Urapakkam, Chennai –
                    603210.
                  </p>
                </div>

                <div className="border-t border-white/15 pt-5 transition-transform duration-300 hover:translate-x-1">
                  <div className="flex items-center gap-3">
                    <MapPinIcon />
                    <h3 className="text-lg font-bold text-white">
                      Development Center - India
                    </h3>
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-slate-200/85">
                    3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram,
                    Namakkal – 637 408
                  </p>
                  <a
                    href="tel:+919080185828"
                    className="group mt-2.5 inline-flex items-center gap-2 text-base font-medium text-white transition-colors hover:text-[#FF8E01]"
                  >
                    <PhoneIcon />
                    <span>Mobile : +91 – 9080185828</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Group 2: International Sales Desks (2 open columns) */}
            <div
              className={`border-t border-white/15 pt-7 transition-all duration-700 delay-300 ${
                hasEntered
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FF8E01]">
                International Sales Desks
              </p>

              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 sm:divide-x sm:divide-white/15">
                {/* Canada */}
                <div className="transition-transform duration-300 hover:translate-x-1">
                  <div className="flex items-center gap-3">
                    <CanadaFlagIcon />
                    <h3 className="text-lg font-bold text-white">
                      Sales - Canada
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-col gap-2 text-base">
                    <a
                      href="tel:+18196783604"
                      className="group inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-[#FF8E01]"
                    >
                      <PhoneIcon />
                      <span>Phone : +1 (819) 678-3604</span>
                    </a>
                    <a
                      href="mailto:sales@yaacreations.com"
                      className="group inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-[#FF8E01]"
                    >
                      <MailIcon />
                      <span>sales@yaacreations.com</span>
                    </a>
                  </div>
                </div>

                {/* Singapore */}
                <div className="transition-transform duration-300 hover:translate-x-1 sm:pl-8">
                  <div className="flex items-center gap-3">
                    <SingaporeFlagIcon />
                    <h3 className="text-lg font-bold text-white">
                      Sales - Singapore
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-col gap-2 text-base">
                    <a
                      href="tel:+6593801745"
                      className="group inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-[#FF8E01]"
                    >
                      <PhoneIcon />
                      <span>Phone : +65 9380 1745</span>
                    </a>
                    <a
                      href="mailto:sales@yaacreations.com"
                      className="group inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-[#FF8E01]"
                    >
                      <MailIcon />
                      <span>sales@yaacreations.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
