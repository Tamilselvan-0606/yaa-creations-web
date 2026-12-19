"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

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

const CHANNEL_NODES = [
  {
    id: "sla",
    badge: "Fast Routing",
    title: "Response Within 48 Hours",
    detail: "Routed directly to the right lead",
    offsetClass: "sm:translate-x-0",
    delay: "0s",
    icon: "clock",
  },
  {
    id: "email",
    badge: "Direct Desk",
    title: "sales@yaacreations.com",
    detail: "Canada • Singapore • India",
    offsetClass: "sm:translate-x-6",
    delay: "0.9s",
    icon: "mail",
  },
  {
    id: "call",
    badge: "Phone Support",
    title: "+91 – 9080185828",
    detail: "Global engineering & sales",
    offsetClass: "sm:translate-x-0",
    delay: "1.8s",
    icon: "phone",
  },
] as const;

function ChannelIcon({ icon }: { icon: (typeof CHANNEL_NODES)[number]["icon"] }) {
  if (icon === "clock") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5 text-[#FF8E01]"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }

  if (icon === "mail") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5 text-[#FF8E01]"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="contact-phone-ring h-5 w-5 text-[#FF8E01]"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function ContactBanner() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveCard((prev) => (prev + 1) % CHANNEL_NODES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  return (
    <section
      aria-labelledby="contact-banner-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative isolate w-full overflow-hidden bg-[#080132] px-6 py-16 text-white sm:px-10 sm:py-20 lg:py-24"
    >
      {/* Subtle architectural grid & drifting warm #FF8E01 glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,142,1,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,142,1,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_85%_75%_at_50%_50%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="contact-aurora-drift pointer-events-none absolute -left-24 top-1/4 h-[380px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.18)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="contact-aurora-drift pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.16)_0%,transparent_70%)] blur-3xl"
        style={{ animationDelay: "-4.5s" }}
      />

      {/* Sweeping diagonal warm light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="gallery-prism-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01]/20 to-transparent blur-xl" />
      </div>

      {/* Smooth flowing voice/signal soundwaves sweeping across the bottom */}
      <svg
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="contact-wave-shift pointer-events-none absolute inset-x-0 bottom-0 h-32 w-[110%] opacity-60 sm:h-40"
      >
        <path
          d="M 0 110 Q 150 60 300 105 T 600 95 T 900 110 T 1200 90"
          fill="none"
          stroke="rgba(255, 142, 1, 0.32)"
          strokeWidth="1.6"
          strokeDasharray="8 14"
          className="network-signal-flow"
        />
        <path
          d="M 0 130 Q 180 85 360 122 T 720 115 T 1080 128 T 1200 112"
          fill="none"
          stroke="rgba(245, 241, 232, 0.16)"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Contact Us hero intro & animated vertical signal rail */}
        <div className="relative pl-5 lg:col-span-6">
          {/* Animated vertical pulse rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-0 top-1 w-[2px] overflow-hidden bg-white/15"
          >
            <span className="gallery-rail-slide block h-20 w-full bg-gradient-to-b from-transparent via-[#FF8E01] to-transparent shadow-[0_0_12px_rgba(255,142,1,0.95)]" />
          </div>

          <div className="hero-animate-enter inline-flex items-center gap-2 rounded-[4px] border border-[#FF8E01]/45 bg-[#FF8E01]/10 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF8E01]" />
            Let&apos;s Connect
          </div>

          <h1
            id="contact-banner-heading"
            className="hero-animate-enter mt-5 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            style={{ animationDelay: "90ms" }}
          >
            Start a Conversation with{" "}
            <span className="text-[#FF8E01]">Yaa Creations</span>
          </h1>

          <p
            className="hero-animate-enter mt-5 max-w-xl text-base leading-relaxed text-[#F5F1E8]/85 sm:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            Whether you&apos;re building a new software product, modernizing
            enterprise systems, or exploring global consulting—share your goals
            and our team will connect with you promptly.
          </p>

          <div
            className="hero-animate-enter mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "260ms" }}
          >
            <a
              href="#contact-form-heading"
              className="inline-flex h-11 items-center justify-center rounded-[4px] bg-[#FF8E01] px-7 font-display text-base font-bold text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:scale-[1.02] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              Send a Message
            </a>
            <a
              href="#global-locations-heading"
              className="inline-flex h-11 items-center justify-center rounded-[4px] border border-[#FF8E01]/50 bg-[#0e0447]/80 px-7 font-display text-base font-bold text-white transition-all duration-200 hover:border-[#FF8E01] hover:bg-[#FF8E01]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              Explore Our Offices
            </a>
          </div>
        </div>

        {/* Right column: Ringing communication hub connected to 3 animated channel cards */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto flex max-w-[560px] flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            {/* Animated branching routing lines + glowing moving signal packets (sm+) */}
            <svg
              viewBox="0 0 260 320"
              aria-hidden="true"
              className="pointer-events-none absolute left-14 top-1/2 hidden h-[320px] w-[220px] -translate-y-1/2 sm:block"
            >
              <path
                id="route-top"
                d="M 10 160 C 90 160, 100 52, 210 52"
                fill="none"
                stroke="rgba(255, 142, 1, 0.32)"
                strokeWidth="1.6"
              />
              <path
                d="M 10 160 C 90 160, 100 52, 210 52"
                fill="none"
                stroke="#FF8E01"
                strokeWidth="2.2"
                strokeDasharray="6 20"
                className="network-signal-flow"
              />
              {!prefersReducedMotion && (
                <circle r="4" fill="#FF8E01">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin="0s">
                    <mpath href="#route-top" />
                  </animateMotion>
                </circle>
              )}

              <path
                id="route-mid"
                d="M 10 160 L 230 160"
                fill="none"
                stroke="rgba(255, 142, 1, 0.32)"
                strokeWidth="1.6"
              />
              <path
                d="M 10 160 L 230 160"
                fill="none"
                stroke="#FF8E01"
                strokeWidth="2.2"
                strokeDasharray="6 20"
                className="network-signal-flow"
                style={{ animationDelay: "0.7s" }}
              />
              {!prefersReducedMotion && (
                <circle r="4" fill="#FF8E01">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin="0.8s">
                    <mpath href="#route-mid" />
                  </animateMotion>
                </circle>
              )}

              <path
                id="route-bot"
                d="M 10 160 C 90 160, 100 268, 210 268"
                fill="none"
                stroke="rgba(255, 142, 1, 0.32)"
                strokeWidth="1.6"
              />
              <path
                d="M 10 160 C 90 160, 100 268, 210 268"
                fill="none"
                stroke="#FF8E01"
                strokeWidth="2.2"
                strokeDasharray="6 20"
                className="network-signal-flow"
                style={{ animationDelay: "1.4s" }}
              />
              {!prefersReducedMotion && (
                <circle r="4" fill="#FF8E01">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin="1.6s">
                    <mpath href="#route-bot" />
                  </animateMotion>
                </circle>
              )}
            </svg>

            {/* Left Hub: Round Ringing Phone Beacon */}
            <div className="relative z-10 flex h-40 w-40 shrink-0 items-center justify-center">
              <span className="contact-ring-ripple absolute h-32 w-32 rounded-full border-2 border-[#FF8E01]/65" />
              <span
                className="contact-ring-ripple absolute h-32 w-32 rounded-full border-2 border-[#FF8E01]/45"
                style={{ animationDelay: "1.1s" }}
              />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FF8E01]/80 bg-[#0e0447] shadow-2xl shadow-[#FF8E01]/35">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="contact-phone-ring h-9 w-9 text-[#FF8E01]"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </div>
            </div>

            {/* Right Stack: 3 Sequentially Highlighted Floating Channel Cards */}
            <div className="relative z-10 flex w-full max-w-[330px] flex-col gap-4 sm:pr-4">
              {CHANNEL_NODES.map((node, idx) => {
                const isHighlighted = idx === activeCard;
                return (
                  <div
                    key={node.id}
                    onMouseEnter={() => setActiveCard(idx)}
                    style={{ animationDelay: node.delay }}
                    className={`hero-float-slow flex items-start gap-3.5 rounded-[4px] border bg-[#0e0447]/95 px-4 py-3.5 shadow-xl backdrop-blur-md transition-all duration-500 ${
                      node.offsetClass
                    } ${
                      isHighlighted
                        ? "scale-[1.02] border-[#FF8E01] shadow-[#FF8E01]/25"
                        : "border-white/15 shadow-black/40 hover:border-[#FF8E01]/70"
                    }`}
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#FF8E01]/40 bg-[#FF8E01]/15">
                      <ChannelIcon icon={node.icon} />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FF8E01]">
                        {node.badge}
                      </span>
                      <p className="mt-0.5 font-display text-base font-bold leading-snug text-white sm:text-lg">
                        {node.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#F5F1E8]/80 sm:text-sm">
                        {node.detail}
                      </p>
                    </div>
                  </div>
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
