"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MobileAppAnimatedShowcase } from "./MobileAppAnimatedShowcase";
import { MobileSectionBackdropCanvas } from "./MobileSectionBackdropCanvas";
import { ServiceSectionBackdropCanvas } from "./ServiceSectionBackdropCanvas";

interface ServiceDetail {
  id: string;
  title: string;
  summary: string;
  deliverables: readonly string[];
  techFocus: readonly string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

const SERVICE_SECTIONS: readonly ServiceDetail[] = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    summary:
      "We architect and build bespoke software systems shaped around your exact business workflows—replacing rigid spreadsheets and disconnected tools with unified, scalable platforms.",
    deliverables: [
      "Tailored ERP, CRM & Inventory Systems",
      "Multi-Tenant SaaS Product Architecture",
      "Role-Based Access & Audit Controls",
      "Legacy System Modernization & Migration",
    ],
    techFocus: ["Microservices", "REST & GraphQL", "PostgreSQL", "Cloud Native"],
    image: {
      src: "/images/image copy 7.png",
      alt: "Custom software development workstation showing code architecture, cloud services, APIs, and multi-device applications",
      width: 768,
      height: 512,
    },
  },
  {
    id: "web-development",
    title: "Web Development",
    summary:
      "From high-converting corporate experiences to complex enterprise portals, we craft fast, accessible, and SEO-ready web applications engineered for reliability at scale.",
    deliverables: [
      "Full-Stack Web Portals & Dashboards",
      "Responsive Design Systems & UI Engineering",
      "High-Performance SSR & Edge Caching",
      "Secure Payment & Third-Party Integrations",
    ],
    techFocus: ["Next.js", "React", "TypeScript", "Node.js"],
    image: {
      src: "/images/image copy 8.png",
      alt: "Software engineer building modern web applications on a desktop workstation",
      width: 740,
      height: 493,
    },
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    summary:
      "Deliver intuitive mobile experiences your customers and field teams love—combining smooth native performance, offline resilience, and seamless cloud synchronization.",
    deliverables: [
      "Cross-Platform iOS & Android Applications",
      "Offline-First Storage & Real-Time Sync",
      "Push Notifications & Biometric Auth",
      "App Store & Play Store Release Management",
    ],
    techFocus: ["React Native", "Flutter", "iOS / Swift", "Android / Kotlin"],
  },
  {
    id: "ai-ml",
    title: "AI & ML Development",
    summary:
      "Turn operational data into measurable competitive edge with custom machine learning models, intelligent document processing, and domain-trained AI assistants.",
    deliverables: [
      "Predictive Analytics & Forecasting Models",
      "Custom AI Assistants & Knowledge Search",
      "Automated Document & Workflow Extraction",
      "Data Pipelines & Model Monitoring",
    ],
    techFocus: ["Python", "LLM Workflows", "Predictive ML", "Data Pipelines"],
    image: {
      src: "/images/image copy 10.png",
      alt: "Engineer working on a laptop with artificial intelligence and neural network workflows",
      width: 626,
      height: 417,
    },
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    summary:
      "Keep mission-critical systems secure, fast, and dependable long after launch with dedicated SLA-backed engineering support, proactive monitoring, and continuous optimization.",
    deliverables: [
      "24/7 Uptime Monitoring & Incident Response",
      "Security Patching & Compliance Hardening",
      "Database Tuning & Cloud Cost Optimization",
      "Dedicated Feature Enhancements & Retainers",
    ],
    techFocus: ["Observability", "CI/CD", "Zero-Downtime", "SLA Support"],
    image: {
      src: "/images/image copy 11.png",
      alt: "Systems engineer monitoring and maintaining enterprise server rack infrastructure",
      width: 683,
      height: 360,
    },
  },
] as const;

function ServiceFeatureBand({
  service,
  index,
}: {
  service: ServiceDetail;
  index: number;
}) {
  const bandRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasEntered(true);
        observer.disconnect();
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isLight = index % 2 === 0;
  const reverseCols = index % 2 === 1;

  return (
    <section
      id={service.id}
      ref={bandRef}
      aria-labelledby={`${service.id}-heading`}
      className={`relative isolate w-full scroll-mt-20 overflow-hidden px-6 py-16 sm:px-10 sm:py-24 ${
        isLight ? "bg-[#F5F1E8] text-[#080132]" : "bg-[#080132] text-white"
      }`}
    >
      {/* Animated ambient geometric & node backdrop */}
      {service.id === "mobile-app" ? (
        <MobileSectionBackdropCanvas />
      ) : (
        <ServiceSectionBackdropCanvas
          theme={isLight ? "light" : "dark"}
          variant={index}
        />
      )}

      {/* Subtle breathing ambient glow behind showcase */}
      <div
        aria-hidden="true"
        className={`hero-pulse-glow pointer-events-none absolute top-1/2 h-[380px] w-[440px] -translate-y-1/2 rounded-full blur-3xl ${
          reverseCols ? "left-[-4%]" : "right-[-4%]"
        } ${
          isLight
            ? "bg-[radial-gradient(circle,rgba(255,142,1,0.16)_0%,transparent_70%)]"
            : "bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)]"
        }`}
      />

      <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Text Content Column */}
        <div
          className={`transition-all duration-700 ease-out lg:col-span-6 ${
            reverseCols ? "lg:order-2" : "lg:order-1"
          } ${
            hasEntered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id={`${service.id}-heading`}
            className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem] ${
              isLight ? "text-[#080132]" : "text-white"
            }`}
          >
            {service.title}
          </h2>

          <div
            aria-hidden="true"
            style={{ transitionDelay: hasEntered ? "60ms" : "0ms" }}
            className={`mt-3 h-[2px] w-14 origin-left bg-[#FF8E01] transition-transform duration-700 ease-out ${
              hasEntered ? "scale-x-100" : "scale-x-0"
            }`}
          />

          <p
            style={{ transitionDelay: hasEntered ? "80ms" : "0ms" }}
            className={`mt-4 font-sans text-sm leading-relaxed transition-all duration-700 ease-out sm:text-base ${
              hasEntered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            } ${isLight ? "text-[#080132]/80" : "text-[#F5F1E8]/80"}`}
          >
            {service.summary}
          </p>

          {/* Key deliverables */}
          <ul
            className={`mt-6 divide-y border-y ${
              isLight
                ? "divide-[#080132]/12 border-[#080132]/12"
                : "divide-white/12 border-white/12"
            }`}
          >
            {service.deliverables.map((item, itemIdx) => (
              <li
                key={item}
                style={{
                  transitionDelay: hasEntered ? `${120 + itemIdx * 75}ms` : "0ms",
                }}
                className={`group flex items-center gap-3 py-3 font-sans text-sm font-medium transition-all duration-500 ease-out hover:pl-1.5 ${
                  hasEntered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                } ${isLight ? "text-[#080132]" : "text-[#F5F1E8]"}`}
              >
                <span
                  aria-hidden="true"
                  style={{ animationDelay: `${itemIdx * 400}ms` }}
                  className="service-dot-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8E01] transition-transform duration-200 group-hover:scale-125"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Tech focus + CTA */}
          <div
            style={{ transitionDelay: hasEntered ? "400ms" : "0ms" }}
            className={`mt-6 flex flex-col items-start gap-5 transition-all duration-700 ease-out ${
              hasEntered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <p
              className={`font-sans text-xs font-semibold tracking-wide ${
                isLight ? "text-[#080132]/65" : "text-[#F5F1E8]/65"
              }`}
            >
              {service.techFocus.join("  •  ")}
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[4px] bg-[#FF8E01] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#080132] shadow-md shadow-[#FF8E01]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff9e22] hover:shadow-lg hover:shadow-[#FF8E01]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8E01] focus-visible:ring-offset-2 sm:text-sm"
            >
              Discuss {service.title.split(" ")[0]}
            </Link>
          </div>
        </div>

        {/* Visual Showcase Column */}
        <div
          className={`transition-all duration-700 delay-150 ease-out lg:col-span-6 ${
            reverseCols ? "lg:order-1" : "lg:order-2"
          } ${
            hasEntered
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-6 scale-[0.97] opacity-0"
          }`}
        >
          <div
            style={{ animationDelay: `${index * 0.45}s` }}
            className={`about-float-card group relative overflow-hidden rounded-[4px] border p-2 shadow-2xl transition-colors duration-500 hover:border-[#FF8E01]/65 ${
              isLight
                ? "border-[#080132]/15 bg-[#080132] shadow-[#080132]/20"
                : "border-[#FF8E01]/25 bg-[#050023] shadow-black/40"
            }`}
          >
            <div className="relative overflow-hidden rounded-[2px]">
              <div
                aria-hidden="true"
                className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
              />
              <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                {service.id === "mobile-app" ? (
                  <MobileAppAnimatedShowcase />
                ) : (
                  service.image && (
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      width={service.image.width}
                      height={service.image.height}
                      className="service-image-drift h-auto w-full object-cover"
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesCatalogSection() {
  return (
    <div id="services-catalog">
      {SERVICE_SECTIONS.map((service, idx) => (
        <ServiceFeatureBand key={service.id} service={service} index={idx} />
      ))}
    </div>
  );
}
