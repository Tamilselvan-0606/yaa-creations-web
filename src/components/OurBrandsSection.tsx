"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { useInView } from "./useInView";
import { useScrollProgress } from "./useScrollProgress";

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

function ModuleIcon({ icon }: { icon: ModuleIconType }) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "h-5 w-5",
  };

  switch (icon) {
    case "face":
      return (
        <svg {...shared}>
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <circle cx="9.5" cy="10" r="0.8" fill="currentColor" />
          <circle cx="14.5" cy="10" r="0.8" fill="currentColor" />
          <path d="M9.5 14.5c1.5 1.3 3.5 1.3 5 0" />
        </svg>
      );
    case "geo":
      return (
        <svg {...shared}>
          <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case "payroll":
      return (
        <svg {...shared}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="M7 15h4" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="m9 16 2 2 4-4" />
        </svg>
      );
    case "users":
      return (
        <svg {...shared}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 19c0-2.8 2.7-5 6-5s6 2.2 6 5" />
          <path d="M16 11.5a2.5 2.5 0 1 0 0-5" />
          <path d="M17.5 19c1.8-.5 3.5-1.8 3.5-4" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...shared}>
          <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" />
          <path d="M19 16l.8 2 .8.8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </svg>
      );
    case "video":
      return (
        <svg {...shared}>
          <rect x="3" y="6" width="13" height="12" rx="2" />
          <path d="m16 10 5-3v10l-5-3v-4Z" />
        </svg>
      );
    case "rx":
      return (
        <svg {...shared}>
          <path d="M6 4h8l4 4v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
          <path d="M9 11h6" />
          <path d="M9 15h4" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" />
          <path d="m9.5 12 2 2 3.5-4" />
        </svg>
      );
    case "chart":
      return (
        <svg {...shared}>
          <path d="M4 19V5" />
          <path d="M4 19h16" />
          <path d="m8 15 4-4 3 3 4-6" />
        </svg>
      );
    case "trophy":
      return (
        <svg {...shared}>
          <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
          <path d="M8 6H5a2 2 0 0 0 0 4h3" />
          <path d="M16 6h3a2 2 0 0 1 0 4h-3" />
          <path d="M12 13v4" />
          <path d="M8 21h8" />
        </svg>
      );
    case "bell":
      return (
        <svg {...shared}>
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8Z" />
          <path d="M10.3 20a2 2 0 0 0 3.4 0" />
        </svg>
      );
  }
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


const CARD_TABS = ["Overview", "Modules", "Highlights"] as const;
type CardTab = (typeof CARD_TABS)[number];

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

function BrandCard({ brand, index, total }: { brand: BrandLogo; index: number; total: number }) {
  const [tab, setTab] = useState<CardTab>("Overview");
  const [moduleIdx, setModuleIdx] = useState(0);
  const tabIndex = CARD_TABS.indexOf(tab);
  const activeModule = brand.modules[moduleIdx];
  const idBase = `brand-${brand.id}`;

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = CARD_TABS[(tabIndex + delta + CARD_TABS.length) % CARD_TABS.length];
    setTab(next);
    document.getElementById(`${idBase}-tab-${next}`)?.focus();
  };

  return (
    <div className="relative">
      {/* ---------- Coloured product header ---------- */}
      <header
        className="relative overflow-hidden px-6 py-5 text-white sm:px-8"
        style={{
          background: `linear-gradient(120deg, ${brand.bannerBg} 0%, ${brand.bannerBg} 45%, ${hexAlpha(brand.accentColor, 0.95)} 140%)`,
        }}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:18px_18px]" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10">
          <span className="logo-sheen-sweep block h-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[6.5rem] font-bold leading-none text-white/10">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative flex flex-wrap items-center gap-4 sm:gap-5">
          <span
            className={`flex h-14 w-40 shrink-0 items-center justify-center rounded-[6px] px-3 shadow-lg shadow-black/20 ${
              brand.darkTile ? "bg-[#080132] ring-1 ring-white/15" : "bg-white"
            }`}
          >
            <Image src={brand.src} alt={brand.name} width={brand.width} height={brand.height} className={brand.imgClass} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
              {brand.detailEyebrow}
            </p>
            <h3 className="mt-1 text-2xl leading-tight text-white sm:text-[1.75rem]">{brand.title}</h3>
            <p className="mt-0.5 text-xs font-medium italic text-white/75">{brand.tagline}</p>
          </div>
          <div className="hidden text-right sm:block">
            <p className="font-display text-sm font-bold text-white/60">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <span className="mt-1.5 inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white ring-1 ring-white/25 backdrop-blur">
              {brand.category}
            </span>
          </div>
        </div>
      </header>

      {/* ---------- Body ---------- */}
      <div className="relative grid gap-7 px-6 pb-6 pt-5 sm:px-8 sm:pb-7 md:grid-cols-[1fr_150px] md:items-start">
        <div className="min-w-0">
          {/* Segmented tabs with sliding pill */}
          <div
            role="tablist"
            aria-label={`${brand.title} details`}
            onKeyDown={onTabKeyDown}
            className="relative grid grid-cols-3 rounded-full bg-[#080132]/[0.06] p-1"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-1 left-1 rounded-full bg-[#080132] shadow-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: "calc((100% - 0.5rem) / 3)", transform: `translateX(${tabIndex * 100}%)` }}
            />
            {CARD_TABS.map((item) => {
              const selected = item === tab;
              return (
                <button
                  key={item}
                  id={`${idBase}-tab-${item}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${idBase}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(item)}
                  className={`relative z-10 rounded-full py-2 font-sans text-xs font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] sm:text-sm ${
                    selected ? "text-white" : "text-[#080132]/60 hover:text-[#080132]"
                  }`}
                >
                  {item}
                  {item === "Modules" && (
                    <span className={`ml-1.5 rounded-full px-1.5 text-[10px] ${selected ? "bg-[#FF8E01] text-[#080132]" : "bg-[#080132]/10"}`}>
                      {brand.modules.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab panel */}
          <div
            id={`${idBase}-panel`}
            role="tabpanel"
            aria-labelledby={`${idBase}-tab-${tab}`}
            className="mt-5 min-h-[232px]"
          >
            {tab === "Overview" && (
              <div key="overview" className="brand-spotlight-enter">
                <p className="font-display text-lg font-bold leading-snug text-[#080132] sm:text-xl">
                  {brand.detailTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#080132]/75">{brand.detailDescription}</p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {brand.detailBadges.map((badge, bIdx) => (
                    <li
                      key={badge}
                      className="brand-feature-reveal flex items-center gap-2.5 rounded-[6px] border border-[#080132]/10 bg-white px-3 py-2.5 text-xs font-semibold leading-snug text-[#080132] shadow-sm"
                      style={{ animationDelay: `${120 + bIdx * 80}ms` }}
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: brand.accentColor }}
                      >
                        <CheckIcon />
                      </span>
                      {badge}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tab === "Modules" && (
              <div key="modules" className="brand-spotlight-enter">
                <div className="grid grid-cols-2 gap-2">
                  {brand.modules.map((mod, mIdx) => {
                    const selected = mIdx === moduleIdx;
                    return (
                      <button
                        key={mod.title}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setModuleIdx(mIdx)}
                        className={`group flex items-center gap-2.5 rounded-[6px] border px-2.5 py-2 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
                          selected
                            ? "border-[#080132] bg-[#080132] text-white shadow-md"
                            : "border-[#080132]/10 bg-white text-[#080132]/80 hover:-translate-y-0.5 hover:border-[#FF8E01]/60"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors [&_svg]:h-3.5 [&_svg]:w-3.5 ${
                            selected ? "bg-[#FF8E01] text-[#080132]" : "bg-[#080132] text-[#FF8E01]"
                          }`}
                        >
                          <ModuleIcon icon={mod.icon} />
                        </span>
                        <span className="line-clamp-2 text-[11px] font-semibold leading-snug sm:text-xs">{mod.title}</span>
                      </button>
                    );
                  })}
                </div>
                <div
                  key={moduleIdx}
                  className="brand-spotlight-enter mt-3 rounded-[6px] border-l-[3px] bg-white px-4 py-3 shadow-sm"
                  style={{ borderLeftColor: brand.accentColor }}
                  aria-live="polite"
                >
                  <p className="text-xs font-bold text-[#080132]">{activeModule.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#080132]/70">{activeModule.summary}</p>
                </div>
              </div>
            )}

            {tab === "Highlights" && (
              <div key="highlights" className="brand-spotlight-enter">
                <p className="text-sm leading-relaxed text-[#080132]/75">{brand.description}</p>
                <ul className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                  {[...brand.features, ...brand.detailBadges].map((item, hIdx) => (
                    <li
                      key={item}
                      className="brand-feature-reveal flex items-start gap-2.5 text-sm font-medium text-[#080132]"
                      style={{ animationDelay: `${80 + hIdx * 60}ms` }}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF8E01]/15 text-[#FF8E01]">
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#080132]/10 pt-5">
            <Link
              href="/contact"
              className="relative inline-flex h-11 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-6 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-md shadow-[#FF8E01]/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              <span aria-hidden="true" className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              <span className="relative z-10">Request Free Demo</span>
            </Link>
            {brand.websiteUrl && brand.websiteLabel && (
              <a
                href={brand.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#080132]/20 px-5 font-display text-sm font-bold uppercase tracking-wider text-[#080132] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#080132] hover:bg-[#080132] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
              >
                {brand.websiteLabel}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">&#8599;</span>
              </a>
            )}
          </div>
        </div>

        {/* Phone preview */}
        <div className="relative mx-auto mt-2 hidden md:block" aria-hidden="true">
          <span className="logo-aura-pulse absolute -inset-6 rounded-full opacity-40 blur-2xl" style={{ backgroundColor: brand.accentColor }} />
          <div className="brand-preview-float relative aspect-[9/18.5] w-[150px] overflow-hidden rounded-[1.6rem] border-[6px] border-[#0d0a2a] bg-[#0d0a2a] shadow-[0_24px_50px_rgba(8,1,50,0.35)]">
            <span className="absolute left-1/2 top-1 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-[#0d0a2a]" />
            <Image src={brand.previewSrc} alt="" width={brand.previewWidth} height={brand.previewHeight} sizes="150px" className="h-full w-full rounded-[1.2rem] object-cover object-top" />
            <span className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>
          <p className="relative mt-4 text-center text-[11px] font-semibold text-[#080132]/55">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#080132]/[0.06] px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: brand.accentColor }} />
              {brand.category}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function OurBrandsSection() {
  const [headRef, inView] = useInView<HTMLDivElement>(0.25);
  const [stackRef, progress] = useScrollProgress<HTMLDivElement>(0.35);
  const count = ALL_BRANDS.length;
  const activeIndex = Math.min(count - 1, Math.floor(progress * count));

  /** Scrolls so the stack's progress lands in the middle of the chosen card's slot. */
  const scrollToBrand = (idx: number) => {
    const stack = stackRef.current;
    if (!stack) return;
    const rect = stack.getBoundingClientRect();
    const targetProgress = (idx + 0.5) / count;
    const delta = rect.top - (window.innerHeight * 0.35 - targetProgress * rect.height);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: delta, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="our-brands"
      aria-labelledby="our-brands-heading"
      className="relative isolate w-full overflow-clip bg-[#080132] px-4 py-16 sm:px-8 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="hero-pulse-glow pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.16)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        {/* ---------- Sticky intro + product index ---------- */}
        <div ref={headRef} className="lg:sticky lg:top-24 lg:self-start">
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
            className={`mt-5 max-w-md text-sm leading-relaxed text-slate-300/85 transition-all delay-200 duration-700 sm:text-base ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Transform the way you work with a specialized suite of digital
            products crafted by Yaa Creations across industries.
          </p>

          {/* Counter that follows the stack */}
          <div className="mt-10 hidden items-center gap-4 lg:flex" aria-hidden="true">
            <span className="font-display text-6xl font-bold tabular-nums text-white">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <div className="h-[2px] flex-1 overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#FF8E01] to-[#f5447e]"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <span className="font-display text-2xl font-bold text-white/30">
              {String(count).padStart(2, "0")}
            </span>
          </div>

          {/* Product index */}
          <ul className="mt-8 hidden space-y-1 lg:block">
            {ALL_BRANDS.map((brand, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={brand.id}>
                  <button
                    type="button"
                    onClick={() => scrollToBrand(idx)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex w-full items-center gap-3 rounded-[4px] px-3 py-2 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
                      isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-transform duration-300 ${isActive ? "scale-125" : "scale-75 opacity-50"}`}
                      style={{ backgroundColor: brand.accentColor }}
                    />
                    <span
                      className={`font-display text-lg font-bold transition-all duration-300 ${
                        isActive ? "translate-x-1 text-white" : "text-white/45 group-hover:text-white/80"
                      }`}
                    >
                      {brand.title}
                    </span>
                    <span className={`ml-auto text-[11px] text-white/40 transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}>
                      {brand.category}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className={`relative mt-10 inline-flex h-12 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-7 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all delay-300 duration-700 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <span
              aria-hidden="true"
              className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
            <span className="relative z-10">Explore Our Brands</span>
          </Link>
        </div>

        {/* ---------- Sticky stacking product cards ---------- */}
        <div ref={stackRef} className="relative">
          {ALL_BRANDS.map((brand, idx) => {
            // Cards behind the active one shrink and dim slightly.
            const depth = Math.max(0, progress * count - idx - 1);
            const scale = 1 - Math.min(depth, 3) * 0.04;
            const dim = Math.min(depth, 3) * 0.1;
            return (
              <div
                key={brand.id}
                id={`brand-${brand.id}`}
                className="sticky pb-6"
                style={{ top: `${6 + idx * 1.25}rem` }}
              >
                <article
                  aria-label={brand.title}
                  className={`relative origin-top overflow-hidden rounded-[8px] text-[#080132] shadow-[0_24px_70px_rgba(0,0,0,0.45)] transition-[transform,filter] duration-300 ease-out bg-[#F5F1E8]`}
                  style={{ transform: `scale(${scale})`, filter: `brightness(${1 - dim})` }}
                >
                  <BrandCard brand={brand} index={idx} total={count} />
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
