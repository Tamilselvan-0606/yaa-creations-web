"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useInView } from "./useInView";
import { usePrefersReducedMotion, useScrollProgress } from "./useScrollProgress";

type ModuleIconType =
  | "face"
  | "geo"
  | "payroll"
  | "calendar"
  | "users"
  | "sparkle"
  | "video"
  | "rx"
  | "shield"
  | "chart"
  | "trophy"
  | "bell";

interface BrandModule {
  title: string;
  summary: string;
  icon: ModuleIconType;
}

interface BrandLogo {
  id: string;
  title: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: readonly string[];
  accentColor: string;
  src: string;
  width: number;
  height: number;
  previewSrc: string;
  previewWidth: number;
  previewHeight: number;
  darkTile: boolean;
  imgClass: string;
  bannerSrc: string;
  bannerWidth: number;
  bannerHeight: number;
  bannerBg: string;
  detailEyebrow: string;
  detailTitle: string;
  detailDescription: string;
  detailBadges: readonly string[];
  modules: readonly BrandModule[];
  websiteUrl?: string;
  websiteLabel?: string;
}

const ALL_BRANDS: BrandLogo[] = [
  {
    id: "yaa-connect",
    title: "Yaa Connect",
    name: "Yaa Connect - Your Trusted Partner in HRMS Solutions",
    category: "AI-Powered HRMS",
    tagline: "Your Trusted Partner in HRMS Solutions",
    description:
      "An AI-driven Human Resource Management System built for startups, SMEs, and enterprises to automate attendance, leave approvals, payroll, and employee self-service in one unified app.",
    features: [
      "Facial Recognition Attendance",
      "Automated Payroll & Payslips",
      "Self-Service Leave Tracking",
    ],
    accentColor: "#16A34A",
    src: "/images/image copy.png",
    width: 686,
    height: 194,
    previewSrc: "/images/product-1.jpg",
    previewWidth: 1080,
    previewHeight: 1909,
    darkTile: false,
    imgClass: "max-h-11 w-auto max-w-full object-contain",
    bannerSrc: "/images/image copy 12.png",
    bannerWidth: 1916,
    bannerHeight: 666,
    bannerBg: "#26348B",
    detailEyebrow: "AI-Powered HRMS & Workforce Suite",
    detailTitle: "Yaa Connect — Smart Attendance, Payroll & Team Operations",
    detailDescription:
      "Developed by Yaa Creations, Yaa Connect automates everyday HR operations through a cloud portal and companion Android & iOS apps—eliminating proxy attendance with liveness-checked face recognition while unifying leave workflows, geofenced check-ins, and error-free payroll.",
    detailBadges: [
      "Zero Proxy Attendance",
      "iOS & Android Apps",
      "Role-Based Cloud Security",
    ],
    websiteUrl: "https://yaaconnect.com",
    websiteLabel: "Visit yaaconnect.com",
    modules: [
      {
        title: "Face Recognition & Liveness Attendance",
        summary:
          "Touch-free and card-free mobile check-ins powered by AI facial recognition with anti-spoofing liveness detection to eliminate proxy punching while syncing breaks and work hours.",
        icon: "face",
      },
      {
        title: "Geo-Fencing & GPS Location Tracking",
        summary:
          "Configure virtual geographic boundaries for offices and project sites so distributed, hybrid, and field teams clock in strictly from approved locations in real time.",
        icon: "geo",
      },
      {
        title: "Automated Payroll & Digital Payslips",
        summary:
          "Automatically computes monthly salaries, allowances, bonuses, and deductions directly from attendance and leave records, generating downloadable historical payslips.",
        icon: "payroll",
      },
      {
        title: "Leave & Multi-Level Approvals",
        summary:
          "Employees submit leave requests directly from the mobile app while managers review balances and approve workflows that sync immediately with payroll cycles.",
        icon: "calendar",
      },
      {
        title: "Smart Directory & Performance Tracking",
        summary:
          "Centralized digital staff profiles, department hierarchies, role-based access control, continuous goal evaluation, and structured feedback logs built for growing teams.",
        icon: "users",
      },
      {
        title: "HR Copilot AI & Workforce Analytics",
        summary:
          "Action-enabled conversational AI assistant for instant everyday HR tasks alongside real-time workforce insights, policy compliance tools, and exportable reports.",
        icon: "sparkle",
      },
    ],
  },
  {
    id: "docmotez",
    title: "DocMötez",
    name: "DocMötez - Your Trusted Clinical Partner",
    category: "Clinical & Telehealth",
    tagline: "Your Trusted Clinical Partner",
    description:
      "A comprehensive digital healthcare platform connecting doctors, patients, and clinics with online video consultations, smart appointment scheduling, e-prescriptions, and billing.",
    features: [
      "Online Video Consultations",
      "AI Appointment Scheduling",
      "E-Prescriptions & Pharmacy",
    ],
    accentColor: "#0284C7",
    src: "/images/image copy 2.png",
    width: 782,
    height: 214,
    previewSrc: "/images/product-4.jpg",
    previewWidth: 983,
    previewHeight: 2014,
    darkTile: false,
    imgClass: "max-h-11 w-auto max-w-full object-contain",
    bannerSrc: "/images/image copy 13.png",
    bannerWidth: 1905,
    bannerHeight: 770,
    bannerBg: "#0068D6",
    detailEyebrow: "Smart Clinical & Virtual Care Platform",
    detailTitle: "DocMötez — Virtual Clinics, Telehealth & Hospital Operations",
    detailDescription:
      "Accessible at docmotez.com with dedicated Patient and Doctor mobile apps, DocMötez empowers clinics, hospitals, and independent physicians to launch virtual care in minutes—combining HD teleconsultations, AI-driven scheduling, digital prescriptions, pharmacy workflows, and HIPAA/GDPR/ABDM-aligned medical records.",
    detailBadges: [
      "HIPAA & GDPR Compliant",
      "ABDM Aligned",
      "Doctor & Patient Apps",
    ],
    websiteUrl: "https://docmotez.com",
    websiteLabel: "Visit docmotez.com",
    modules: [
      {
        title: "HD Video & Chat Teleconsultation",
        summary:
          "Connect patients with licensed specialists from home through secure encrypted video visits, real-time consultation chat, and seamless follow-up continuity.",
        icon: "video",
      },
      {
        title: "AI-Powered Appointment Scheduling",
        summary:
          "Automate in-person and virtual visit calendars with intelligent slot optimization, doctor queue management, and instant patient confirmations.",
        icon: "calendar",
      },
      {
        title: "Digital E-Prescriptions & Records",
        summary:
          "Doctors issue structured digital prescriptions with dosage instructions that can be securely viewed by patients or routed straight to pharmacies.",
        icon: "rx",
      },
      {
        title: "Integrated Pharmacy Management",
        summary:
          "Manage dispensary queues, medication stock alerts, batch expiry tracking, and prescription fulfillment inside a single clinical dashboard.",
        icon: "shield",
      },
      {
        title: "Hospital & EMR Patient Profiles",
        summary:
          "Maintain unified electronic medical records, diagnostic histories, vitals trends, and multi-department patient journeys across outpatient and inpatient visits.",
        icon: "users",
      },
      {
        title: "Clinical Billing & Revenue Insights",
        summary:
          "Streamline consultation invoicing, diagnostic charges, receipts, and daily settlement summaries with zero manual reconciliation.",
        icon: "payroll",
      },
    ],
  },
  {
    id: "doc-dentq",
    title: "Doc DentQ",
    name: "Doc DentQ - Digitize. Simplify. Smile",
    category: "Dental Practice Suite",
    tagline: "Digitize. Simplify. Smile",
    description:
      "A specialized dental care and clinic management application tailored for dental practices to organize visits, patient treatment records, chair schedules, and family dental dues.",
    features: [
      "Dental Visit & Record Tracking",
      "Appointment & Chair Management",
      "Family Dental Dues Overview",
    ],
    accentColor: "#0D9488",
    src: "/images/dental-new-logo-z5IYLXhF.png",
    width: 400,
    height: 400,
    previewSrc: "/images/product-5.jpg",
    previewWidth: 1080,
    previewHeight: 1953,
    darkTile: false,
    imgClass: "max-h-[72px] w-auto max-w-full object-contain",
    bannerSrc: "/images/image copy 14.png",
    bannerWidth: 1836,
    bannerHeight: 654,
    bannerBg: "#0A0F1D",
    detailEyebrow: "Specialized Dental Clinic Operating System",
    detailTitle: "Doc DentQ — Modern Dental Practice & Patient Care Suite",
    detailDescription:
      "Built by Yaa Creations, Doc DentQ connects dentists, receptionists, nurses, pharmacists, and patients in a dedicated dental ecosystem—simplifying chairside appointments, X-ray and treatment progress records, custom dental packages, pharmacy inventory, and transparent billing.",
    detailBadges: [
      "Chairside Workflow",
      "Family Care Accounts",
      "Multi-Role Clinic Access",
    ],
    modules: [
      {
        title: "Easy Appointment & Chair Booking",
        summary:
          "Convert prospects into scheduled patients effortlessly with conflict-free doctor & dental chair timelines, upcoming visit views, and automated patient reminders.",
        icon: "calendar",
      },
      {
        title: "Digital Dental Records & X-Rays",
        summary:
          "Access past dental charts, diagnostic radiographs, root-canal/orthodontic milestones, and prescription doses with clarity for both clinicians and patients.",
        icon: "rx",
      },
      {
        title: "Customized Treatment Packages",
        summary:
          "Create bundled care plans and multi-sitting dental packages—allowing clinics to track procedure stages, completed sessions, and follow-up dates smoothly.",
        icon: "sparkle",
      },
      {
        title: "Smart Billing & Family Dues Tracking",
        summary:
          "Generate clear treatment invoices, track partial payments or family account balances, and automate clinic receipts with minimal front-desk effort.",
        icon: "payroll",
      },
      {
        title: "Smart Dental Pharmacy & Inventory",
        summary:
          "Coordinate post-procedure medications, monitor clinical consumables and dental stock levels, and synchronize dispensing with doctor prescriptions.",
        icon: "shield",
      },
      {
        title: "Role-Based Staff & Video Consults",
        summary:
          "Provide tailored permissions for dentists, nurses, receptionists, and pharmacists alongside virtual check-ins for pre-visit evaluations.",
        icon: "video",
      },
    ],
  },
  {
    id: "turfy-lock",
    title: "TurfyLock",
    name: "Turfy Lock - Book. Play. Lock Your Turf",
    category: "Sports Venue Booking",
    tagline: "Book. Play. Lock Your Turf",
    description:
      "A smart sports arena discovery and turf booking app that lets players explore local cricket, football, and badminton grounds, inspect live availability, and reserve slots in a few taps.",
    features: [
      "Live Venue Slot Availability",
      "Instant Cricket & Turf Booking",
      "Digital Passes & Confirmations",
    ],
    accentColor: "#65A30D",
    src: "/images/image copy 3.png",
    width: 1917,
    height: 867,
    previewSrc: "/images/product-2.jpg",
    previewWidth: 1080,
    previewHeight: 1952,
    darkTile: true,
    imgClass: "max-h-14 w-auto max-w-full object-contain",
    bannerSrc: "/images/image copy 15.png",
    bannerWidth: 1901,
    bannerHeight: 832,
    bannerBg: "#0B0F0D",
    detailEyebrow: "Live Sports Arena & Turf Reservation App",
    detailTitle: "TurfyLock — Find Your Turf & Lock Your Playing Slot",
    detailDescription:
      "Available on Google Play and the Apple App Store (turfylock.com), TurfyLock connects active sports communities across 500+ partner venues and 100k+ players—delivering live multi-sport slot discovery for cricket, football, badminton, tennis, and basketball with instant secure checkout.",
    detailBadges: [
      "500+ Turf Partners",
      "100k+ Active Players",
      "4.9/5 Store Rating",
    ],
    websiteUrl: "https://turfylock.com",
    websiteLabel: "Visit turfylock.com",
    modules: [
      {
        title: "Real-Time Slot Availability",
        summary:
          "Check live court and ground schedules by city, sport, and hour so teams lock their exact playing window instantly with zero double-bookings.",
        icon: "calendar",
      },
      {
        title: "Multi-Sport Venue Discovery",
        summary:
          "Browse box cricket turfs, football pitches, badminton courts, tennis arenas, and basketball courts with verified venue galleries, surface specs, and pricing.",
        icon: "geo",
      },
      {
        title: "Secure Instant Digital Payments",
        summary:
          "Complete match bookings in a few taps with integrated digital payment gateways, transparent hourly rates, and instant confirmation passes.",
        icon: "payroll",
      },
      {
        title: "Booking History & Easy Rescheduling",
        summary:
          "Track upcoming matches, inspect past receipts, and handle slot updates, cancellations, or streamlined refund workflows straight inside the app.",
        icon: "shield",
      },
      {
        title: "Tournament & Community Leagues",
        summary:
          "Organize local turf tournaments, join weekend knockouts, and coordinate team matches across neighborhood sports clubs effortlessly.",
        icon: "trophy",
      },
      {
        title: "Automated Match Alerts & Reminders",
        summary:
          "Receive timely kick-off alerts, weather/venue updates, and pre-game reminders so your squad never misses a scheduled slot.",
        icon: "bell",
      },
    ],
  },
  {
    id: "aarudam-ai",
    title: "Aarudam AI",
    name: "Aarudam AI - Align. Analyze. Achieve.",
    category: "AI Astrology & Horary",
    tagline: "Align. Analyze. Achieve.",
    description:
      "An AI-powered astrology and Prasanam guidance platform blending Kundali, Raasi, and Nakshatra frameworks with machine intelligence for personalized daily forecasts and life insights.",
    features: [
      "Daily Raasi & Nakshatra Insights",
      "Automated Birth Chart Analysis",
      "Interactive Ask Aarudam AI",
    ],
    accentColor: "#FF8E01",
    src: "/images/image copy 4.png",
    width: 993,
    height: 295,
    previewSrc: "/images/product-6.jpg",
    previewWidth: 1080,
    previewHeight: 1974,
    darkTile: true,
    imgClass: "max-h-11 w-auto max-w-full object-contain",
    bannerSrc: "/images/image copy 16.png",
    bannerWidth: 1907,
    bannerHeight: 805,
    bannerBg: "#0B071B",
    detailEyebrow: "AI-Powered Vedic & Tamil Horary Platform",
    detailTitle: "Aarudam AI — Ancient Astrological Wisdom Meets AI",
    detailDescription:
      "Featured at aarudamai.com and Google Play with a 4.8-star user rating and 1M+ downloads milestone visuals, Aarudam AI pairs traditional Tamil astrology, Jathagam, and Jamakkol Prasanam calculations with intelligent conversational guidance—delivering instant, bilingual Raasi and planetary insights.",
    detailBadges: [
      "Tamil & English Insights",
      "Jamakkol Prasanam Ready",
      "4.8★ Rated Platform",
    ],
    websiteUrl: "https://aarudamai.com",
    websiteLabel: "Visit aarudamai.com",
    modules: [
      {
        title: "Automated Jathagam & Kundali Charts",
        summary:
          "Generate accurate birth charts instantaneously from date, time, and birthplace—eliminating manual panchangam calculations for clear planetary positions.",
        icon: "chart",
      },
      {
        title: "Jamakkol & Prasanam Horary Engine",
        summary:
          "Rooted in Tamil horary systems analyzing Uthayam, Arudam, Kavippu, Naligai, and Jamam indicators to guide immediate questions and milestone decisions.",
        icon: "sparkle",
      },
      {
        title: "Interactive Ask Aarudam AI",
        summary:
          "Ask targeted questions on career, marriage, finances, and ventures to receive contextual AI interpretations based on Dasa-Bukthi and transits.",
        icon: "users",
      },
      {
        title: "Daily Raasi, Nakshatra & Pada Feed",
        summary:
          "Explore today's moon position, Nakshatra pada, and personalized Tamil/English horoscope briefings delivered cleanly on one daily dashboard.",
        icon: "calendar",
      },
      {
        title: "Numerology & Life Compatibility",
        summary:
          "Combine astrological house readings with numerological indicators and relationship compatibility scores for holistic personal guidance.",
        icon: "shield",
      },
      {
        title: "Cloud & Mobile Multi-Device Sync",
        summary:
          "Save family horoscopes, revisit past readings, and switch seamlessly between Android mobile apps and the web portal anytime.",
        icon: "bell",
      },
    ],
  },
  {
    id: "yaa-care",
    title: "YAA Care",
    name: "YAA Care - Digital Healthcare & Telemedicine",
    category: "Digital Health Ecosystem",
    tagline: "Connected Patient & Doctor Care",
    description:
      "A complete telehealth ecosystem with YaaCare Patient and Doctor apps enabling instant specialist video consultations, flexible booking slots, and verified e-prescriptions shared with pharmacies.",
    features: [
      "Instant Specialist Video Visits",
      "Patient & Doctor Mobile Apps",
      "Verified Digital E-Prescriptions",
    ],
    accentColor: "#0EA5E9",
    src: "/images/image copy 5.png",
    width: 888,
    height: 468,
    previewSrc: "/images/product-yaa-care.jpg",
    previewWidth: 756,
    previewHeight: 1344,
    darkTile: true,
    imgClass: "max-h-14 w-auto max-w-full object-contain",
    bannerSrc: "/images/image copy 17.png",
    bannerWidth: 1815,
    bannerHeight: 741,
    bannerBg: "#156BB1",
    detailEyebrow: "AI-Assisted Telemedicine & Health Network",
    detailTitle: "YAA Care — Smart Patient, Doctor & Pharmacy Ecosystem",
    detailDescription:
      "Built by Yaa Creations with dedicated YaaCare Patient and YaaCare Doctor apps on Google Play, YAA Care bridges general practitioners and specialists across pediatrics, dermatology, gynecology, and mental wellness—powered by AI-assisted scheduling, time-zone smart reminders, HIPAA-grade video visits, and instant digital Rx.",
    detailBadges: [
      "Multi-Specialty Telecare",
      "Time-Zone Smart Calendars",
      "YaaCare Patient & Doctor",
    ],
    modules: [
      {
        title: "AI-Powered Appointment Scheduling",
        summary:
          "Intelligent scheduling assistant recognizes intent and coordinates clinic or virtual consultation slots tailored automatically to each patient's local time zone.",
        icon: "sparkle",
      },
      {
        title: "Instant Multi-Specialty Video Visits",
        summary:
          "Connect securely with certified doctors across general practice, pediatrics, dermatology, gynecology, and mental health through live HD telehealth sessions.",
        icon: "video",
      },
      {
        title: "Smart Reminders & Follow-Up Alerts",
        summary:
          "Deliver real-time push notifications and interval reminders ahead of consultations so both patients and care teams stay effortlessly on schedule.",
        icon: "bell",
      },
      {
        title: "Shareable Verified E-Prescriptions",
        summary:
          "Receive structured digital prescriptions immediately after consultation that can be shared safely with nearby pharmacies for faster medication pickup.",
        icon: "rx",
      },
      {
        title: "Unified Doctor & Patient Portals",
        summary:
          "Separate purpose-built mobile interfaces allow doctors to manage availability and case notes while patients review visit records on the go.",
        icon: "users",
      },
      {
        title: "HIPAA-Aligned Security & Continuity",
        summary:
          "Protect sensitive vitals, consultation transcripts, and clinical histories with encrypted cloud architecture and verified access controls.",
        icon: "shield",
      },
    ],
  },
];



/** Converts "#16A34A" to "rgba(22, 163, 74, alpha)". */
function hexAlpha(hex: string, alpha: number) {
  const v = hex.replace("#", "");
  return `rgba(${parseInt(v.slice(0, 2), 16)}, ${parseInt(v.slice(2, 4), 16)}, ${parseInt(v.slice(4, 6), 16)}, ${alpha})`;
}

function CheckIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const easeOut = (v: number) => 1 - Math.pow(1 - v, 3);
/** Share of each scroll step spent wiping the next product in; the rest is dwell time. */
const WIPE_SHARE = 0.6;

/** Where the highlight badges float around the phone (desktop). */
const BADGE_SPOTS = [
  "left-0 top-[14%] -translate-x-[55%]",
  "right-0 top-[44%] translate-x-[55%]",
  "left-0 bottom-[12%] -translate-x-[45%]",
] as const;

function BrandCard({
  brand,
  index,
  onJump,
  reveal = 1,
}: {
  brand: BrandLogo;
  index: number;
  onJump: (idx: number) => void;
  /** 0..1 entrance progress, driven by scroll on desktop. */
  reveal?: number;
}) {
  const enter = easeOut(reveal);
  const total = ALL_BRANDS.length;
  const [openModule, setOpenModule] = useState(0);
  const idBase = `brand-${brand.id}`;
  const animated = reveal < 1;

  return (
    <div
      className="relative flex h-full flex-col overflow-hidden text-white"
      style={{
        background: `linear-gradient(120deg, ${brand.bannerBg} 0%, ${brand.bannerBg} 42%, ${hexAlpha(brand.accentColor, 0.92)} 135%)`,
      }}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:22px_22px]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-4 select-none font-display text-[12rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.12)] lg:text-[18rem]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* ---------- Top bar: logo, quick facts, counter ---------- */}
      <div className="relative flex shrink-0 flex-wrap items-center gap-x-8 gap-y-4 px-6 pt-6 sm:px-10 lg:px-12 lg:pt-8">
        <span
          className={`flex h-14 w-40 shrink-0 items-center justify-center rounded-[6px] px-3 shadow-lg shadow-black/25 ${
            brand.darkTile ? "bg-[#080132] ring-1 ring-white/15" : "bg-white"
          }`}
        >
          <Image src={brand.src} alt={brand.name} width={brand.width} height={brand.height} className={brand.imgClass} />
        </span>

        <dl className="hidden items-center gap-8 font-sans md:flex">
          {[
            { label: "Category", value: brand.category },
            { label: "Modules", value: String(brand.modules.length).padStart(2, "0") },
            { label: "Key features", value: String(brand.features.length).padStart(2, "0") },
          ].map((fact) => (
            <div key={fact.label}>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">{fact.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="ml-auto text-right">
          <p className="font-sans text-sm font-semibold tabular-nums text-white/80">
            {String(index + 1).padStart(2, "0")} <span className="text-white/40">/ {String(total).padStart(2, "0")}</span>
          </p>
          <nav aria-label="Products" className="mt-2 hidden justify-end gap-1.5 lg:flex">
            {ALL_BRANDS.map((b, bIdx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => onJump(bIdx)}
                aria-label={`Show ${b.title}`}
                aria-current={bIdx === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  bIdx === index ? "w-7 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </nav>
        </div>
      </div>

      {/* ---------- Main: story | phone | modules ---------- */}
      <div className="relative grid min-h-0 flex-1 items-center gap-10 px-6 py-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-12 lg:px-12 lg:py-6 xl:gap-16">
        {/* Story */}
        <div
          className="min-w-0"
          style={animated ? { opacity: enter, transform: `translateY(${(1 - enter) * 60}px)` } : undefined}
        >
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF8E01]">
            {brand.detailEyebrow}
          </p>
          <h3 className="mt-3 text-4xl leading-[1.05] text-white xl:text-5xl 2xl:text-6xl">{brand.title}</h3>
          <p className="mt-2 font-sans text-sm font-medium italic text-white/75">{brand.tagline}</p>
          <p className="mt-5 font-sans text-sm leading-relaxed text-white/80 2xl:text-base">{brand.detailDescription}</p>

          <ul className="mt-6 space-y-2.5">
            {brand.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 font-sans text-sm font-medium text-white">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF8E01] text-[#080132]">
                  <CheckIcon />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-[4px] bg-[#FF8E01] px-6 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request Free Demo
            </Link>
            {brand.websiteUrl && brand.websiteLabel && (
              <a
                href={brand.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-b border-white/40 pb-0.5 font-sans text-sm font-semibold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {brand.websiteLabel}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">&#8599;</span>
              </a>
            )}
          </div>
        </div>

        {/* Phone with floating highlights */}
        <div
          className="relative mx-auto hidden md:block"
          aria-hidden="true"
          style={animated ? { transform: `translateY(${(1 - enter) * 260}px) rotate(${(1 - enter) * -18}deg)` } : undefined}
        >
          <span className="logo-aura-pulse absolute -inset-12 rounded-full opacity-50 blur-3xl" style={{ backgroundColor: brand.accentColor }} />
          <div className="brand-preview-float relative aspect-[9/18.5] h-[380px] overflow-hidden rounded-[2rem] border-[7px] border-[#0d0a2a] bg-[#0d0a2a] shadow-[0_30px_70px_rgba(0,0,0,0.5)] lg:h-[min(440px,calc(100dvh-13rem))] 2xl:h-[min(540px,calc(100dvh-13rem))]">
            <span className="absolute left-1/2 top-1.5 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-[#0d0a2a]" />
            <Image src={brand.previewSrc} alt="" width={brand.previewWidth} height={brand.previewHeight} sizes="270px" className="h-full w-full rounded-[1.5rem] object-cover object-top" />
          </div>
          {brand.detailBadges.map((badge, bIdx) => (
            <span
              key={badge}
              className={`absolute z-10 hidden whitespace-nowrap xl:block ${BADGE_SPOTS[bIdx % BADGE_SPOTS.length]}`}
              style={animated ? { opacity: clamp01(enter * 1.6 - 0.4 - bIdx * 0.15) } : undefined}
            >
              <span
                className="brand-preview-float flex items-center gap-2 rounded-full bg-white px-3.5 py-2 font-sans text-xs font-semibold text-[#080132] shadow-xl shadow-black/30"
                style={{ animationDelay: `${bIdx * 0.9}s` }}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ backgroundColor: brand.accentColor }}>
                  <CheckIcon />
                </span>
                {badge}
              </span>
            </span>
          ))}
        </div>

        {/* Modules accordion */}
        <div
          className="min-w-0"
          style={animated ? { opacity: enter, transform: `translateX(${(1 - enter) * 70}px)` } : undefined}
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#FF8E01]">
            Inside the platform
          </p>
          <ul className="mt-3">
            {brand.modules.map((mod, mIdx) => {
              const open = mIdx === openModule;
              const panelId = `${idBase}-module-${mIdx}`;
              return (
                <li key={mod.title} className="border-b border-white/10 last:border-b-0">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenModule(mIdx)}
                    className="group flex w-full items-center gap-4 py-3.5 text-left font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span className={`w-7 shrink-0 text-sm font-semibold tabular-nums transition-colors ${open ? "text-[#FF8E01]" : "text-white/40"}`}>
                      {String(mIdx + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 text-base font-semibold transition-colors ${open ? "text-white" : "text-white/70 group-hover:text-white"}`}>
                      {mod.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-xl leading-none transition-transform duration-300 ${open ? "rotate-45 text-[#FF8E01]" : "text-white/50"}`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <p className="overflow-hidden pl-11 font-sans text-[15px] leading-relaxed text-white/80">
                      <span className="block pb-4">{mod.summary}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function OurBrandsSection() {
  const [headRef, inView] = useInView<HTMLDivElement>(0.25);
  // 0 when the stack reaches the top of the screen, 1 when it has fully scrolled past.
  const [stackRef, progress] = useScrollProgress<HTMLDivElement>(0);
  const reduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const pinned = isDesktop && !reduced;
  const count = ALL_BRANDS.length;
  // Steps scrolled while the stage is pinned: 0 .. count-1.
  const step = Math.min(progress * count, count - 1);
  const revealOf = (idx: number) => (idx === 0 ? 1 : clamp01((step - (idx - 1)) / WIPE_SHARE));
  const activeIndex = ALL_BRANDS.reduce((acc, _, idx) => (revealOf(idx) >= 0.5 ? idx : acc), 0);

  /** Scrolls to the full-screen slide of the chosen product. */
  const scrollToBrand = (idx: number) => {
    const target = document.getElementById(`brand-${ALL_BRANDS[idx].id}`);
    const stack = stackRef.current;
    if (!target || !stack) return;
    const stackTop = window.scrollY + stack.getBoundingClientRect().top;
    // Land just after the wipe for this product has finished.
    const top = pinned
      ? stackTop + (idx === 0 ? 0 : idx - 1 + WIPE_SHARE + 0.05) * window.innerHeight
      : window.scrollY + target.getBoundingClientRect().top - 80;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="our-brands"
      aria-labelledby="our-brands-heading"
      className="relative isolate w-full overflow-clip bg-[#080132] pt-16 sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      {/* ---------- Intro ---------- */}
      <div ref={headRef} className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#FF8E01] transition-all duration-700 ${
                inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              Our products
            </p>
            <h2
              id="our-brands-heading"
              className={`mt-3 text-3xl leading-tight tracking-tight text-[#F5F1E8] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              Our Brands
            </h2>
            <p
              className={`mt-5 max-w-xl text-sm leading-relaxed text-slate-300/85 transition-all delay-200 duration-700 sm:text-base ${
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              Transform the way you work with a specialized suite of digital
              products crafted by Yaa Creations across industries.
            </p>
          </div>
          <Link
            href="/contact"
            className={`inline-flex h-12 items-center justify-center self-start rounded-[4px] bg-[#FF8E01] px-7 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all delay-300 duration-700 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] lg:self-end ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Explore Our Brands
          </Link>
        </div>

        {/* Product chips: jump straight to a product */}
        <ul className="mt-8 flex flex-wrap gap-2">
          {ALL_BRANDS.map((brand, idx) => (
            <li
              key={brand.id}
              style={{ transitionDelay: inView ? `${300 + idx * 70}ms` : "0ms" }}
              className={`transition-all duration-500 ${inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <button
                type="button"
                onClick={() => scrollToBrand(idx)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-display text-sm font-bold text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: brand.accentColor }} />
                {brand.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Pinned stage: each product wipes in from the phone corner ---------- */}
      <div
        ref={stackRef}
        className="relative z-10 mt-12 px-3 pb-6 sm:px-4 lg:mt-16 lg:px-0 lg:pb-0"
        style={pinned ? { height: `${count * 100}dvh` } : undefined}
      >
        <div className={pinned ? "sticky top-0 h-[100dvh] p-4" : ""}>
          <div className={pinned ? "relative h-full" : ""}>
            {ALL_BRANDS.map((brand, idx) => {
              const reveal = pinned ? revealOf(idx) : 1;
              const next = pinned && idx < count - 1 ? revealOf(idx + 1) : 0;
              const isTop = !pinned || idx === activeIndex;
              const hidden = pinned && (reveal === 0 || next === 1);
              return (
                <div
                  key={brand.id}
                  id={`brand-${brand.id}`}
                  aria-hidden={pinned && !isTop ? true : undefined}
                  inert={pinned && !isTop ? true : undefined}
                  className={pinned ? "absolute inset-0" : "pb-4"}
                  style={
                    pinned
                      ? {
                          zIndex: idx,
                          visibility: hidden ? "hidden" : "visible",
                          clipPath:
                            idx === 0 ? undefined : `circle(${easeOut(reveal) * 150}% at 88% 100%)`,
                        }
                      : undefined
                  }
                >
                  <article
                    aria-label={brand.title}
                    className="relative h-full overflow-hidden rounded-[10px] bg-[#F5F1E8] text-[#080132] shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
                    style={
                      next > 0
                        ? { transform: `scale(${1 - next * 0.05})`, filter: `brightness(${1 - next * 0.45})` }
                        : undefined
                    }
                  >
                    <BrandCard brand={brand} index={idx} onJump={scrollToBrand} reveal={reveal} />
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
