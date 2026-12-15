"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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

function BrandTile({
  brand,
  delayMs,
  hasEntered,
  isActive,
  isExpanded,
  onActivate,
  onSelect,
}: {
  brand: BrandLogo;
  delayMs: number;
  hasEntered: boolean;
  isActive: boolean;
  isExpanded: boolean;
  onActivate: () => void;
  onSelect: () => void;
}) {
  const highlighted = isActive || isExpanded;

  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onSelect}
      aria-pressed={highlighted}
      aria-expanded={isExpanded}
      aria-label={`Preview and open ${brand.title} details`}
      style={{ transitionDelay: hasEntered ? `${delayMs}ms` : "0ms" }}
      className={`group relative flex h-20 w-full items-center justify-center overflow-hidden rounded-[4px] border px-4 py-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8E01] ${
        brand.darkTile
          ? highlighted
            ? "-translate-y-1 scale-[1.04] border-[#FF8E01] bg-[#080132] shadow-lg shadow-[#FF8E01]/25"
            : "border-[#080132]/25 bg-[#080132] shadow-md shadow-[#080132]/20 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#FF8E01]"
          : highlighted
            ? "-translate-y-1 scale-[1.04] border-[#FF8E01] bg-white shadow-lg shadow-[#FF8E01]/25"
            : "border-[#080132]/12 bg-white shadow-sm shadow-[#080132]/8 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#FF8E01]"
      } ${
        hasEntered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      {/* Active top accent bar */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-[#FF8E01] transition-transform duration-300 ${
          highlighted ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />

      {/* Subtle hover shimmer sweep */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01]/15 to-transparent transition-opacity duration-300 ${
          highlighted
            ? "logo-sheen-sweep opacity-100"
            : "opacity-0 group-hover:opacity-100"
        }`}
      />

      <Image
        src={brand.src}
        alt={brand.name}
        width={brand.width}
        height={brand.height}
        className={`relative z-10 transition-transform duration-300 ${brand.imgClass} ${
          highlighted ? "scale-[1.04]" : "group-hover:scale-[1.03]"
        }`}
      />
    </button>
  );
}

export function OurBrandsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeBrandId, setActiveBrandId] = useState<string | null>(null);
  const [expandedBrandId, setExpandedBrandId] = useState<string | null>(null);

  const activeBrand =
    ALL_BRANDS.find((brand) => brand.id === activeBrandId) ?? null;
  const expandedBrand =
    ALL_BRANDS.find((brand) => brand.id === expandedBrandId) ?? null;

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

  useEffect(() => {
    if (!expandedBrandId || !drawerRef.current) return;
    const timer = window.setTimeout(() => {
      drawerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [expandedBrandId]);

  const handleSelectBrand = (brandId: string) => {
    setActiveBrandId(brandId);
    setExpandedBrandId((prev) => (prev === brandId ? null : brandId));
  };

  return (
    <section
      id="our-brands"
      ref={sectionRef}
      aria-labelledby="our-brands-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* Subtle warm radial glow on #080132 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        {/* Section Heading */}
        <div
          className={`mb-10 text-center transition-all duration-700 ${
            hasEntered
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="our-brands-heading"
            className="text-3xl font-bold tracking-tight text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]"
          >
            Our Brands
          </h2>
        </div>

        <div
          onMouseLeave={() => setActiveBrandId(null)}
          className="relative flex flex-col lg:block"
        >
          {/* Main light ivory #F5F1E8 brand suite container */}
          <div
            className={`relative overflow-hidden rounded-[4px] border border-[#FF8E01]/25 bg-[#F5F1E8] px-7 py-12 text-[#080132] shadow-2xl shadow-black/35 transition-all duration-700 sm:px-12 sm:py-16 lg:w-[78%] lg:pr-56 ${
              hasEntered
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.14)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative z-10">
              <p className="max-w-xl font-sans text-base leading-relaxed text-[#080132]/85 sm:text-lg">
                Transform the way you work with a specialized suite of digital
                products crafted by Yaa Creations across industries.
              </p>

              {/* 6 Brand Logos arranged in a symmetric 3 x 2 grid */}
              <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ALL_BRANDS.map((brand, idx) => (
                  <BrandTile
                    key={brand.id}
                    brand={brand}
                    delayMs={idx * 70}
                    hasEntered={hasEntered}
                    isActive={activeBrandId === brand.id}
                    isExpanded={expandedBrandId === brand.id}
                    onActivate={() => setActiveBrandId(brand.id)}
                    onSelect={() => handleSelectBrand(brand.id)}
                  />
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-[4px] bg-[#FF8E01] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-200 hover:bg-[#ff9e22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8E01] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1E8] sm:text-base"
                >
                  Explore Our Brands
                </Link>
              </div>
            </div>
          </div>

          {/* Overlapping Interactive Spotlight Card */}
          <div
            aria-live="polite"
            className={`relative z-20 mt-6 flex min-h-[380px] flex-col justify-center overflow-hidden rounded-[4px] border border-[#080132]/12 bg-white shadow-2xl shadow-[#080132]/20 transition-all duration-500 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:min-h-[430px] lg:w-[390px] lg:-translate-y-1/2 ${
              hasEntered
                ? "translate-x-0 opacity-100"
                : "translate-x-6 opacity-0"
            }`}
          >
            {activeBrand ? (
              <div
                key={activeBrand.id}
                className="brand-spotlight-enter relative flex h-full flex-col justify-between p-6 text-left sm:p-7"
              >
                {/* Ambient product color glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-20 blur-2xl"
                  style={{ backgroundColor: activeBrand.accentColor }}
                />

                {/* Top pill + reset on touch */}
                <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#080132]/10 pb-3">
                  <span className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF8E01]">
                    <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
                    {activeBrand.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveBrandId(null)}
                    className="rounded-full px-2 py-0.5 font-sans text-[11px] font-semibold text-[#080132]/55 transition hover:bg-[#080132]/5 hover:text-[#080132] lg:hidden"
                  >
                    Reset
                  </button>
                </div>

                {/* Middle: Product Mobile Preview + Details */}
                <div className="relative z-10 mt-4 flex items-center gap-4">
                  {/* Animated Play-Store App Preview */}
                  <div className="brand-preview-float relative aspect-[9/16] w-[112px] shrink-0 overflow-hidden rounded-[8px] border-2 border-[#080132]/15 bg-[#080132] shadow-lg shadow-[#080132]/20 sm:w-[122px]">
                    <Image
                      src={activeBrand.previewSrc}
                      alt={`${activeBrand.title} mobile app preview`}
                      width={activeBrand.previewWidth}
                      height={activeBrand.previewHeight}
                      sizes="140px"
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </div>

                  {/* Title, Tagline & Staggered Key Features */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-2xl font-bold leading-tight text-[#080132]">
                      {activeBrand.title}
                    </h3>
                    <p className="mt-0.5 font-sans text-xs font-semibold text-[#080132]/65">
                      {activeBrand.tagline}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {activeBrand.features.map((feat, fIdx) => (
                        <li
                          key={feat}
                          style={{ animationDelay: `${80 + fIdx * 65}ms` }}
                          className="brand-feature-reveal flex items-start gap-2 font-sans text-xs font-medium leading-snug text-[#080132]/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8E01]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom: Full Descriptive Summary */}
                <p className="relative z-10 mt-4 border-t border-[#080132]/10 pt-3 font-sans text-xs leading-relaxed text-[#080132]/80 sm:text-[13px]">
                  {activeBrand.description}
                </p>
              </div>
            ) : (
              <div className="brand-spotlight-enter flex flex-col items-center justify-center px-8 py-10 text-center lg:py-14">
                <div className="group relative flex items-center justify-center py-2">
                  <div
                    aria-hidden="true"
                    className="logo-aura-pulse pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.26)_0%,rgba(8,1,50,0.08)_52%,transparent_76%)] blur-xl"
                  />
                  <div className="logo-float-breathe relative overflow-hidden rounded-[4px] px-2 py-1 transition-transform duration-500 group-hover:scale-105">
                    <Image
                      src="/images/image.png"
                      alt="Yaa Creations - We Make IT Happen"
                      width={5288}
                      height={1644}
                      className="relative h-14 w-auto object-contain sm:h-16"
                    />
                    <div
                      aria-hidden="true"
                      className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                    />
                  </div>
                </div>
                <p className="mt-5 font-display text-xl font-bold text-[#080132] sm:text-2xl">
                  Your Vision, Powered By Our Craft.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#080132]/10 bg-[#F5F1E8] px-3.5 py-1.5 font-sans text-xs font-medium text-[#080132]/70">
                  <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
                  Hover to preview · Click any logo to expand
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Expandable Animated Product Detail Screen appearing below on brand click */}
        {expandedBrand && (
          <div
            key={expandedBrand.id}
            ref={drawerRef}
            role="region"
            aria-label={`${expandedBrand.title} Product Showcase and Features`}
            className="brand-drawer-expand relative mt-10 overflow-hidden rounded-[6px] border border-[#FF8E01]/35 bg-white text-[#080132] shadow-2xl shadow-black/45"
          >
            {/* Top Showcase Banner Image */}
            <div
              className="relative"
              style={{ backgroundColor: expandedBrand.bannerBg }}
            >
              <Image
                src={expandedBrand.bannerSrc}
                alt={`${expandedBrand.title} showcase banner`}
                width={expandedBrand.bannerWidth}
                height={expandedBrand.bannerHeight}
                sizes="(max-width: 1200px) 100vw, 1160px"
                className="h-auto w-full object-cover"
              />
            </div>

            {/* White Content & Features Section */}
            <div className="px-6 pb-10 pt-6 sm:px-10 sm:pb-12 sm:pt-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#080132]/12 pb-6">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2">
                    <span className="service-dot-pulse h-2 w-2 rounded-full bg-[#FF8E01]" />
                    <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FF8E01]">
                      {expandedBrand.detailEyebrow}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#080132] sm:text-3xl">
                    {expandedBrand.detailTitle}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#080132]/80 sm:text-base">
                    {expandedBrand.detailDescription}
                  </p>
                </div>

                {/* Highlight pills */}
                <div className="flex flex-wrap gap-2">
                  {expandedBrand.detailBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-[#080132]/12 bg-[#F5F1E8] px-3 py-1 font-sans text-xs font-semibold text-[#080132]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* 6 Key Feature Modules Grid with staggered entry */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {expandedBrand.modules.map((mod, idx) => (
                  <div
                    key={mod.title}
                    style={{ animationDelay: `${100 + idx * 70}ms` }}
                    className="brand-feature-reveal group rounded-[4px] border border-[#080132]/10 bg-[#F5F1E8]/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8E01] hover:bg-white hover:shadow-lg hover:shadow-[#080132]/10"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#080132] text-[#FF8E01] transition-transform duration-300 group-hover:scale-110">
                        <ModuleIcon icon={mod.icon} />
                      </span>
                      <h4 className="font-display text-lg font-bold leading-snug text-[#080132]">
                        {mod.title}
                      </h4>
                    </div>
                    <p className="mt-3 font-sans text-xs leading-relaxed text-[#080132]/75 sm:text-sm">
                      {mod.summary}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer action links */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#080132]/12 pt-6">
                <p className="font-sans text-xs text-[#080132]/65 sm:text-sm">
                  Crafted by Yaa Creations with custom onboarding, cloud
                  hosting, and dedicated enterprise support.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {expandedBrand.websiteUrl && expandedBrand.websiteLabel && (
                    <a
                      href={expandedBrand.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-[4px] border border-[#080132] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#080132] transition hover:bg-[#080132] hover:text-white sm:text-sm"
                    >
                      {expandedBrand.websiteLabel}
                    </a>
                  )}
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-[4px] bg-[#FF8E01] px-6 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#080132] shadow-md shadow-[#FF8E01]/25 transition hover:bg-[#ff9e22] sm:text-sm"
                  >
                    Request Free Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
