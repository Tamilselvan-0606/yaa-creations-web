"use client";

import { useEffect, useRef, useState } from "react";

const OFFICE_ADDRESS_LINES = [
  "3rd Floor, Kendy Plaza, TVS Road,",
  "V.Nagar, Koneripatti, Tamil Nadu",
  "637408, India",
] as const;

const FULL_ADDRESS_QUERY =
  "Yaa Creations, 3rd Floor, Kendy Plaza, TVS Road, V.Nagar, Koneripatti, Tamil Nadu 637408, India";

const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  FULL_ADDRESS_QUERY
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const GOOGLE_MAPS_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  FULL_ADDRESS_QUERY
)}`;

export function CorporateAddressSection() {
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
      aria-labelledby="office-address-heading"
      className="relative z-10 w-full px-4 pb-16 pt-2 sm:px-8 sm:pb-24"
    >
      <div className="mx-auto max-w-[960px]">
        <div
          className={`transition-all duration-700 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2">
            <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01]">
              Visit Us
            </span>
          </div>
          <h2
            id="office-address-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Corporate Office Address
          </h2>
          <div
            aria-hidden="true"
            style={{ transitionDelay: hasEntered ? "80ms" : "0ms" }}
            className={`mt-3 h-[2px] w-14 origin-left bg-[#FF8E01] transition-transform duration-700 ease-out ${
              hasEntered ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </div>

        <div
          className={`mt-6 grid grid-cols-1 overflow-hidden rounded-[4px] border border-white/20 bg-[#F5F1E8] shadow-2xl shadow-black/40 transition-all duration-700 delay-150 hover:border-[#FF8E01]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)] lg:grid-cols-12 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Left column: Ivory #F5F1E8 address card */}
          <div className="relative flex flex-col justify-between border-b border-[#080132]/15 bg-[#F5F1E8] p-7 text-[#080132] sm:p-9 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold tracking-tight text-[#080132]">
                  Yaa Creations
                </h3>
                <span className="relative flex h-3 w-3 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="contact-ring-ripple absolute inset-0 rounded-full bg-[#FF8E01]/45"
                  />
                  <span className="service-dot-pulse relative h-2.5 w-2.5 rounded-full bg-[#FF8E01]" />
                </span>
              </div>

              <address className="mt-3 not-italic text-base leading-relaxed text-[#080132]/85">
                {OFFICE_ADDRESS_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              <div className="mt-4 flex items-center gap-2 text-sm text-[#080132]/75">
                <span className="font-semibold text-[#080132]">5.0</span>
                <span className="text-[#FF8E01]" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <span>(23 reviews)</span>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={GOOGLE_MAPS_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex h-11 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-6 font-display text-sm font-bold text-[#080132] shadow-md shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                <span
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
                <span className="relative z-10">Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right column: Embedded Google Map (cropped top to hide Google's duplicate place card) */}
          <div className="relative h-[280px] overflow-hidden bg-zinc-100 sm:h-[340px] lg:col-span-8 lg:h-auto lg:min-h-[340px]">
            <iframe
              title="Yaa Creations Corporate Office Location"
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="-mt-[165px] h-[calc(100%+170px)] w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
