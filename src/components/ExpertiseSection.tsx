"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon: "cloud" | "database" | "shield" | "workplace" | "strategy" | "chip";
}

const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: "cloud",
    title: "Cloud Solutions",
    description:
      "Migrate with confidence. We design secure, scalable cloud infrastructures that reduce downtime and operational costs.",
    icon: "cloud",
  },
  {
    id: "data-ai",
    title: "Data & AI Consulting",
    description:
      "Unlock the full value of your data with predictive analytics, automation, and AI-driven solutions tailored to your industry.",
    icon: "database",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Stay protected with advanced cybersecurity strategies, 24/7 monitoring, and compliance with global regulations.",
    icon: "shield",
  },
  {
    id: "workplace",
    title: "Digital Workplace Solutions",
    description:
      "Empower your teams with modern collaboration tools, remote work infrastructure, and seamless digital workflows.",
    icon: "workplace",
  },
  {
    id: "strategy",
    title: "Digital Strategy",
    description:
      "We develop end-to-end strategies that align your business goals with the right solutions, for smooth adoption and measurable results.",
    icon: "strategy",
  },
  {
    id: "modernization",
    title: "IT Modernization",
    description:
      "Upgrade legacy systems with confidence. Streamline outdated infrastructures into modern, efficient platforms.",
    icon: "chip",
  },
];

function ExpertiseIcon({ icon }: { icon: ExpertiseItem["icon"] }) {
  switch (icon) {
    case "cloud":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M17.5 19H7a4.5 4.5 0 0 1-.42-8.98A5.5 5.5 0 0 1 17.2 8.7a4 4 0 0 1 .3 10.3Z" />
        </svg>
      );
    case "database":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <rect x="4" y="4" width="16" height="4" rx="1.2" />
          <rect x="4" y="10" width="16" height="4" rx="1.2" />
          <rect x="4" y="16" width="16" height="4" rx="1.2" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M12 2.5 4.5 5.6v5.9c0 4.9 3.2 9.4 7.5 10.7 4.3-1.3 7.5-5.8 7.5-10.7V5.6L12 2.5Zm.8 10.2V15h-1.6v-2.3a1.6 1.6 0 1 1 1.6 0Z" />
        </svg>
      );
    case "workplace":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5.5h-5V21H5a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      );
    case "strategy":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <circle cx="6" cy="18" r="2" fill="currentColor" />
          <circle cx="18" cy="6" r="2" fill="currentColor" />
          <path d="M8 18h4a2 2 0 0 0 2-2V8a2 2 0 0 1 2-2" />
          <path d="m6 6 3 3m0-3-3 3" />
        </svg>
      );
    case "chip":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" fill="currentColor" stroke="none" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      );
  }
}

export function ExpertiseSection() {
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

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="expertise-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-6 pb-28 pt-4 sm:px-10 sm:pb-32 sm:pt-6"
    >
      {/* Subtle ambient glow behind the card grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.16)_0%,rgba(255,142,1,0.08)_45%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <h2
          id="expertise-heading"
          className={`text-center text-3xl font-bold tracking-tight text-slate-200 transition-all duration-700 sm:text-4xl ${
            hasEntered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Our Expertise
        </h2>

        {/* 3x2 animated card grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              onMouseMove={handleCardMouseMove}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className={`expertise-spotlight-card group relative flex flex-col rounded-2xl border border-white/10 bg-[#0e0342]/90 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#f5447e]/55 hover:shadow-xl hover:shadow-[#f5447e]/20 ${
                hasEntered
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-8 scale-[0.97] opacity-0"
              }`}
            >
              <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#f5447e]/20 group-hover:text-[#FF8E01]">
                <ExpertiseIcon icon={item.icon} />
              </div>

              <h3 className="text-lg font-bold tracking-tight text-white">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom consultation CTA */}
        <div
          className={`mt-14 flex flex-col items-center justify-center gap-4 text-center transition-all duration-700 delay-300 ${
            hasEntered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <p className="text-xs text-slate-400 sm:text-sm">
            Can&apos;t find what you&apos;re looking for?
          </p>

          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#FF8E01] px-7 font-display text-sm font-bold text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-300 hover:scale-[1.03] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
          >
            Book Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
