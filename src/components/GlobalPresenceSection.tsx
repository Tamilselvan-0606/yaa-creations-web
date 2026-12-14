"use client";

import { useEffect, useRef, useState } from "react";
import { GlobalPresenceBackdropCanvas } from "./GlobalPresenceBackdropCanvas";
import {
  HIGHLIGHTED_COUNTRY_PATHS,
  projectWorldLonLat,
  WORLD_BASE_LAND_PATH,
} from "./worldMapData";

interface CountryPresence {
  id: string;
  adminName: string;
  name: string;
  region: string;
  role: string;
  lon: number;
  lat: number;
  labelDx: number;
  labelDy: number;
  anchor: "start" | "middle" | "end";
}

const PRESENCE_COUNTRIES: CountryPresence[] = [
  {
    id: "canada",
    adminName: "Canada",
    name: "Canada",
    region: "North America",
    role: "Regional Sales & Client Delivery",
    lon: -104,
    lat: 56,
    labelDx: 0,
    labelDy: -22,
    anchor: "middle",
  },
  {
    id: "germany",
    adminName: "Germany",
    name: "Germany",
    region: "Europe",
    role: "Enterprise Engineering & Consulting",
    lon: 10.45,
    lat: 51.16,
    labelDx: 0,
    labelDy: -22,
    anchor: "middle",
  },
  {
    id: "qatar",
    adminName: "Qatar",
    name: "Qatar",
    region: "Middle East",
    role: "Digital Transformation Partners",
    lon: 51.18,
    lat: 25.35,
    labelDx: -12,
    labelDy: -14,
    anchor: "end",
  },
  {
    id: "india",
    adminName: "India",
    name: "India",
    region: "Headquarters & Development",
    role: "Chennai Office & Rasipuram Engineering Center",
    lon: 78.96,
    lat: 20.59,
    labelDx: 12,
    labelDy: -14,
    anchor: "start",
  },
  {
    id: "sri-lanka",
    adminName: "Sri Lanka",
    name: "Sri Lanka",
    region: "South Asia",
    role: "Strategic Technology Delivery",
    lon: 80.77,
    lat: 7.87,
    labelDx: -12,
    labelDy: 16,
    anchor: "end",
  },
  {
    id: "malaysia",
    adminName: "Malaysia",
    name: "Malaysia",
    region: "Southeast Asia",
    role: "Cloud & Product Solutions",
    lon: 101.97,
    lat: 4.21,
    labelDx: 12,
    labelDy: -12,
    anchor: "start",
  },
  {
    id: "singapore",
    adminName: "Singapore",
    name: "Singapore",
    region: "APAC Hub",
    role: "Sales & Regional Operations",
    lon: 103.82,
    lat: 1.35,
    labelDx: 12,
    labelDy: 16,
    anchor: "start",
  },
];

const INDIA_CENTER = projectWorldLonLat(78.96, 20.59);
const SINGAPORE_CENTER = projectWorldLonLat(103.82, 1.35);

export function GlobalPresenceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeId, setActiveId] = useState<string>("india");
  const [isTourPaused, setIsTourPaused] = useState(false);

  useEffect(() => {
    if (isTourPaused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = PRESENCE_COUNTRIES.findIndex((c) => c.id === prev);
        return PRESENCE_COUNTRIES[(idx + 1) % PRESENCE_COUNTRIES.length].id;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isTourPaused]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasEntered(true);
        observer.disconnect();
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeCountry =
    PRESENCE_COUNTRIES.find((c) => c.id === activeId) ?? PRESENCE_COUNTRIES[3];

  return (
    <section
      id="global-presence"
      ref={sectionRef}
      aria-labelledby="global-presence-heading"
      className="relative isolate w-full overflow-hidden bg-[#080131] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* Twinkling starfield & curved global flight-arc backdrop */}
      <GlobalPresenceBackdropCanvas />

      {/* Subtle warm radial glow on #080131 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div
          className={`text-center transition-all duration-700 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="global-presence-heading"
            className="text-3xl font-bold tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]"
          >
            Global Presence
          </h2>
          <div
            aria-hidden="true"
            className={`mx-auto mt-3 h-[2px] w-16 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent transition-transform duration-700 ${
              hasEntered ? "scale-x-100" : "scale-x-0"
            }`}
          />
          <p className="mx-auto mt-3 max-w-2xl font-sans text-sm leading-relaxed text-[#F5F1E8]/80 sm:text-base">
            Delivering software engineering and digital solutions across 7 key
            global markets.
          </p>
        </div>

        {/* World map container */}
        <div
          onMouseEnter={() => setIsTourPaused(true)}
          onMouseLeave={() => setIsTourPaused(false)}
          className={`relative mt-10 transition-all duration-700 delay-150 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="relative mx-auto w-full max-w-[1040px] overflow-hidden rounded-[4px] border border-[#FF8E01]/35 bg-[#F5F1E8] p-3 shadow-2xl shadow-black/35 sm:p-6">
            <div
              aria-hidden="true"
              className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <svg
              viewBox="0 0 1000 480"
              role="img"
              aria-label="World map highlighting Yaa Creations presence in Canada, Germany, Qatar, India, Sri Lanka, Malaysia, and Singapore"
              className="relative z-10 h-auto w-full select-none"
            >
              {/* Complete Natural Earth base countries */}
              <path
                d={WORLD_BASE_LAND_PATH}
                fill="#D9D3C5"
                stroke="#F5F1E8"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />

              {/* Highlighted presence countries */}
              <g>
                {HIGHLIGHTED_COUNTRY_PATHS.map((country) => {
                  const match = PRESENCE_COUNTRIES.find(
                    (c) => c.adminName === country.name
                  );
                  const isActive = match ? activeId === match.id : false;

                  return (
                    <path
                      key={country.name}
                      d={country.d}
                      fill={isActive ? "#FF8E01" : "#080132"}
                      fillOpacity={isActive ? 0.65 : 0.2}
                      stroke={isActive ? "#080132" : "#FF8E01"}
                      strokeOpacity={isActive ? 0.85 : 0.6}
                      strokeWidth={isActive ? 1.1 : 0.75}
                      strokeLinejoin="round"
                      className="cursor-pointer transition-colors duration-200"
                      onMouseEnter={() => match && setActiveId(match.id)}
                      onClick={() => match && setActiveId(match.id)}
                    />
                  );
                })}
                {/* Singapore territory indicator */}
                <circle
                  cx={SINGAPORE_CENTER[0]}
                  cy={SINGAPORE_CENTER[1]}
                  r="3.2"
                  fill="#FF8E01"
                  fillOpacity={activeId === "singapore" ? 0.95 : 0.7}
                />
              </g>

              {/* Animated connection arcs from India hub + traveling signal packets */}
              <g aria-hidden="true">
                {PRESENCE_COUNTRIES.filter((c) => c.id !== "india").map(
                  (country) => {
                    const [x2, y2] = projectWorldLonLat(country.lon, country.lat);
                    const [x1, y1] = INDIA_CENTER;
                    const mx = (x1 + x2) / 2;
                    const dist = Math.hypot(x2 - x1, y2 - y1);
                    const my = (y1 + y2) / 2 - Math.min(72, dist * 0.22);
                    const isSelected = activeId === country.id;
                    const arcPath = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;

                    return (
                      <g key={`arc-${country.id}`}>
                        <path
                          d={arcPath}
                          fill="none"
                          stroke="#FF8E01"
                          strokeWidth={isSelected ? 2 : 1.1}
                          strokeOpacity={isSelected ? 0.9 : 0.4}
                          strokeDasharray="5 5"
                          className="about-beam-flow"
                        />
                        {isSelected && (
                          <circle r="3.6" fill="#FF8E01">
                            <animateMotion
                              dur="1.8s"
                              repeatCount="indefinite"
                              path={arcPath}
                            />
                          </circle>
                        )}
                      </g>
                    );
                  }
                )}
              </g>

              {/* 7 Country pins */}
              {PRESENCE_COUNTRIES.map((country, idx) => {
                const [cx, cy] = projectWorldLonLat(country.lon, country.lat);
                const isActive = activeId === country.id;

                return (
                  <g
                    key={country.id}
                    transform={`translate(${cx}, ${cy})`}
                    onMouseEnter={() => setActiveId(country.id)}
                    onClick={() => setActiveId(country.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${country.name} — ${country.role}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(country.id);
                      }
                    }}
                  >
                    {/* Animated radar ping + pulse ring */}
                    {isActive && (
                      <circle
                        cx="0"
                        cy="0"
                        r="16"
                        fill="none"
                        stroke="#FF8E01"
                        strokeWidth="1.4"
                        className="about-core-ripple"
                      />
                    )}
                    <circle
                      cx="0"
                      cy="0"
                      r={isActive ? 14 : 10}
                      fill="#FF8E01"
                      fillOpacity={isActive ? 0.28 : 0.14}
                      className="service-dot-pulse"
                      style={{ animationDelay: `${idx * 220}ms` }}
                    />

                    {/* Map pin teardrop */}
                    <g
                      transform={`scale(${isActive ? 1.22 : 1})`}
                      className={`transition-transform duration-300 ${
                        isActive ? "about-node-bob" : ""
                      }`}
                    >
                      <path
                        d="M0,-21 C-5.8,-21 -10.5,-16.3 -10.5,-10.5 C-10.5,-3.6 0,0 0,0 C0,0 10.5,-3.6 10.5,-10.5 C10.5,-16.3 5.8,-21 0,-21 Z"
                        fill={isActive ? "#FF8E01" : "#080132"}
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                      />
                      <circle
                        cx="0"
                        cy="-11"
                        r="3.2"
                        fill={isActive ? "#080132" : "#FF8E01"}
                      />
                    </g>

                    {/* Country label */}
                    <g transform={`translate(${country.labelDx}, ${country.labelDy})`}>
                      <text
                        textAnchor={country.anchor}
                        dominantBaseline="middle"
                        className="fill-[#080132] font-sans text-[11px] font-bold tracking-wide sm:text-[12px]"
                        style={{
                          paintOrder: "stroke",
                          stroke: "#F5F1E8",
                          strokeWidth: "3.5px",
                          strokeLinejoin: "round",
                        }}
                      >
                        {country.name}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 7 Country selector pills + active highlight */}
          <div className="mx-auto mt-6 flex max-w-[960px] flex-wrap items-center justify-center gap-2.5">
            {PRESENCE_COUNTRIES.map((country) => {
              const isActive = activeId === country.id;
              return (
                <button
                  key={country.id}
                  type="button"
                  onClick={() => setActiveId(country.id)}
                  onMouseEnter={() => setActiveId(country.id)}
                  className={`inline-flex items-center gap-2 rounded-[4px] border px-3.5 py-2 font-sans text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isActive
                      ? "border-[#FF8E01] bg-[#FF8E01] text-[#080132] shadow-md shadow-[#FF8E01]/20"
                      : "border-white/20 bg-white/10 text-[#F5F1E8] hover:border-[#FF8E01] hover:bg-white/15"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive
                        ? "bg-[#080132]"
                        : "service-dot-pulse bg-[#FF8E01]"
                    }`}
                  />
                  <span>{country.name}</span>
                </button>
              );
            })}
          </div>

          <p
            key={activeCountry.id}
            className="hero-animate-enter mt-4 text-center font-sans text-xs font-medium text-[#F5F1E8]/85 sm:text-sm"
          >
            <span className="font-bold text-[#FF8E01]">
              {activeCountry.name}
            </span>{" "}
            — {activeCountry.region}: {activeCountry.role}
          </p>
        </div>
      </div>
    </section>
  );
}
