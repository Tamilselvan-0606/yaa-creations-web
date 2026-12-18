"use client";

import { TiltCard } from "./TiltCard";
import { useInView } from "./useInView";

type RoleIcon = "code" | "design" | "cloud" | "qa" | "pm" | "ba";

const ROLES: { title: string; body: string; icon: RoleIcon }[] = [
  {
    title: "Software Engineers",
    body: "Full-stack, mobile and AI engineers who write clean, tested and maintainable code.",
    icon: "code",
  },
  {
    title: "UX/UI Designers",
    body: "Researchers and designers who turn complex workflows into interfaces people enjoy using.",
    icon: "design",
  },
  {
    title: "Cloud & Infrastructure Experts",
    body: "Architects who design secure, scalable environments on AWS, Azure and Google Cloud.",
    icon: "cloud",
  },
  {
    title: "Quality Assurance Specialists",
    body: "Manual and automation testers who protect every release from regressions.",
    icon: "qa",
  },
  {
    title: "Project Managers",
    body: "Delivery leads who keep scope, timelines and communication clear from kickoff to launch.",
    icon: "pm",
  },
  {
    title: "Business Analysts",
    body: "Analysts who translate business goals into precise, buildable requirements.",
    icon: "ba",
  },
];

function RoleGlyph({ icon }: { icon: RoleIcon }) {
  const props = {
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-7 w-7",
    "aria-hidden": true,
  };
  switch (icon) {
    case "code":
      return (
        <svg {...props}>
          <path d="m10 9-5 5 5 5M18 9l5 5-5 5M15.5 6l-3 16" />
        </svg>
      );
    case "design":
      return (
        <svg {...props}>
          <path d="M5 23 17.5 10.5l3 3L8 26H5v-3Z" />
          <path d="m15 13 3 3M20 8l3-3 3 3-3 3" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...props}>
          <path d="M8 20a5 5 0 0 1-.6-10A7 7 0 0 1 21 9.5 5.3 5.3 0 0 1 20.5 20H8Z" />
          <path d="M14 14v8M11 19l3 3 3-3" />
        </svg>
      );
    case "qa":
      return (
        <svg {...props}>
          <path d="M14 3 5 7v7c0 5 4 9 9 11 5-2 9-6 9-11V7l-9-4Z" />
          <path d="m10 14 3 3 5-6" />
        </svg>
      );
    case "pm":
      return (
        <svg {...props}>
          <rect x="4" y="6" width="20" height="18" rx="2" />
          <path d="M4 11h20M9 3v5M19 3v5M9 16h4M9 20h8" />
        </svg>
      );
    case "ba":
      return (
        <svg {...props}>
          <path d="M4 24h20M7 20v-6M12 20V9M17 20v-8M22 20V5" />
        </svg>
      );
  }
}

export function AboutTeamSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.15);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-team-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-16 text-white sm:px-8 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.2)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#FF8E01] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            The people behind the work
          </p>
          <h2
            id="about-team-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            One team, <span className="hero-text-shimmer">every skill you need.</span>
          </h2>
          <p
            className={`mt-4 text-sm leading-relaxed text-slate-300/85 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Cross-functional squads are assembled around each project, so strategy,
            design, engineering and quality move forward together.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: "1200px" }}>
          {ROLES.map((role, idx) => (
            <div
              key={role.title}
              style={{ transitionDelay: inView ? `${200 + idx * 90}ms` : "0ms" }}
              className={`transition-all duration-700 ease-out ${
                inView ? "translate-y-0 rotate-0 opacity-100" : "translate-y-12 rotate-2 opacity-0"
              }`}
            >
              <TiltCard className="group h-full rounded-[6px] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-7 hover:border-[#FF8E01]/50">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-[6px] bg-[#FF8E01]/15 text-[#FF8E01] transition-colors duration-300 group-hover:bg-[#FF8E01] group-hover:text-[#080132]">
                  <RoleGlyph icon={role.icon} />
                </div>
                <h3 className="mt-6 text-2xl text-white">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/85">{role.body}</p>
              </TiltCard>
            </div>
          ))}
        </div>

        <div
          className={`mt-14 flex flex-col items-center justify-between gap-6 rounded-[6px] border border-white/10 bg-white/[0.04] p-8 text-center transition-all delay-700 duration-700 sm:flex-row sm:text-left ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div>
            <h3 className="text-2xl text-white">Want to build with us?</h3>
            <p className="mt-1 text-sm text-slate-300/85">
              We&apos;re always looking for curious engineers, designers and analysts.
            </p>
          </div>
          <a
            href="mailto:hr@yaacreations.com"
            className="relative inline-flex h-12 shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-8 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
          >
            <span
              aria-hidden="true"
              className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
            <span className="relative z-10">Send your CV</span>
          </a>
        </div>
      </div>
    </section>
  );
}
