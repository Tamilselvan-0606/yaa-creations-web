"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ContactBackdropCanvas } from "./ContactBackdropCanvas";

const INQUIRY_TYPES = [
  "Web & Mobile App Development",
  "Cloud Solutions",
  "Data & AI Consulting",
  "Cybersecurity",
  "Digital Workplace Solutions",
  "Digital Strategy",
  "IT Modernization",
  "Partnership & General Inquiry",
] as const;

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  mobileNumber: string;
  inquiryType: string;
  message: string;
  agreePrivacy: boolean;
  receiveUpdates: boolean;
}

interface ContactFormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  mobileNumber?: string;
  message?: string;
  agreePrivacy?: string;
}

const INITIAL_DATA: ContactFormData = {
  firstName: "",
  lastName: "",
  email: "",
  jobTitle: "",
  mobileNumber: "",
  inquiryType: "",
  message: "",
  agreePrivacy: false,
  receiveUpdates: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface BrandDropdownProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}

function BrandDropdown({
  id,
  label,
  placeholder,
  value,
  options,
  onChange,
}: BrandDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        const selectedIdx = options.indexOf(value);
        setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
      }
      return next;
    });
  };

  const selectOption = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        const selectedIdx = options.indexOf(value);
        setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
        return;
      }
      setHighlightedIndex((prev) => (prev + 1) % options.length);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        const selectedIdx = options.indexOf(value);
        setHighlightedIndex(
          selectedIdx >= 0 ? selectedIdx : options.length - 1
        );
        return;
      }
      setHighlightedIndex((prev) =>
        prev <= 0 ? options.length - 1 : prev - 1
      );
      return;
    }

    if ((e.key === "Enter" || e.key === " ") && isOpen) {
      e.preventDefault();
      const targetOption = options[highlightedIndex];
      if (targetOption) {
        selectOption(targetOption);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={toggleMenu}
        onKeyDown={handleKeyDown}
        className={`font-sans flex h-12 w-full items-center justify-between rounded-[4px] border bg-white px-4 text-left text-sm font-normal shadow-sm transition-all focus:outline-none ${
          isOpen
            ? "border-[#FF8E01] ring-2 ring-[#FF8E01]/40"
            : "border-transparent hover:border-[#FF8E01]/60 focus:border-[#FF8E01] focus:ring-2 focus:ring-[#FF8E01]/40"
        }`}
      >
        <span
          className={`truncate ${
            value ? "font-medium text-[#080132]" : "text-zinc-500"
          }`}
        >
          {value || placeholder}
        </span>

        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
          className={`ml-3 h-4 w-4 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#FF8E01]" : "text-zinc-500"
          }`}
        >
          <path
            d="M5 7.5 10 12.5 15 7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 max-h-60 overflow-y-auto rounded-[4px] border border-[#080132]/15 border-t-2 border-t-[#FF8E01] bg-white py-1 shadow-2xl shadow-[#080132]/35"
        >
          {options.map((option, idx) => {
            const isSelected = value === option;
            const isHighlighted = highlightedIndex === idx;

            return (
              <li
                key={option}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => selectOption(option)}
                className={`flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                  isSelected
                    ? "bg-[#080132] font-medium text-white"
                    : isHighlighted
                    ? "bg-[#FF8E01]/15 text-[#080132]"
                    : "text-[#080132] hover:bg-[#FF8E01]/15"
                }`}
              >
                <span className="truncate">{option}</span>
                {isSelected && (
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                    className="ml-2 h-4 w-4 shrink-0 text-[#FF8E01]"
                  >
                    <path
                      d="m4.5 10.5 3.5 3.5 7.5-8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function ContactFormSection() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<ContactFormData | null>(null);

  const validate = (data: ContactFormData): ContactFormErrors => {
    const next: ContactFormErrors = {};
    if (!data.firstName.trim()) {
      next.firstName = "First name is required.";
    }
    if (!data.lastName.trim()) {
      next.lastName = "Last name is required.";
    }
    if (!data.email.trim()) {
      next.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.mobileNumber.trim()) {
      next.mobileNumber = "Mobile number is required.";
    }
    if (!data.message.trim()) {
      next.message = "Please enter your message.";
    }
    if (!data.agreePrivacy) {
      next.agreePrivacy =
        "Please confirm that you agree to the Privacy Policy to continue.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      ...form,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      jobTitle: form.jobTitle.trim(),
      mobileNumber: form.mobileNumber.trim(),
      message: form.message.trim(),
    });
  };

  const handleReset = () => {
    setForm(INITIAL_DATA);
    setErrors({});
    setSubmitted(null);
  };

  const buildMailtoHref = (data: ContactFormData) => {
    const fullName = `${data.firstName} ${data.lastName}`.trim();
    const subject = `Business Inquiry from ${fullName}`;
    const body = [
      `Name: ${fullName}`,
      `Email: ${data.email}`,
      data.jobTitle ? `Job Title: ${data.jobTitle}` : null,
      `Mobile Number: ${data.mobileNumber}`,
      data.inquiryType ? `Inquiry Type: ${data.inquiryType}` : null,
      `Subscribed to Updates: ${data.receiveUpdates ? "Yes" : "No"}`,
      "",
      "Message:",
      data.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    return `mailto:hello@yaacreations.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const fieldClasses =
    "h-12 w-full rounded-[4px] border border-transparent bg-white px-4 text-sm text-[#080132] placeholder:text-zinc-500 shadow-sm transition-all focus:border-[#FF8E01] focus:outline-none focus:ring-2 focus:ring-[#FF8E01]/40";

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-4 py-12 sm:px-8 sm:py-16 lg:py-20"
    >
      {/* Animated background communication & inquiry elements on #F5F1E8 */}
      <ContactBackdropCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft brand radial ambient tints */}
        <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.12)_0%,transparent_70%)] blur-2xl" />
        <div className="absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.14)_0%,transparent_70%)] blur-2xl" />

        {/* Left Top: Ringing Phone with expanding signal ripples */}
        <div className="absolute left-[3.5%] top-[23%] hidden items-center justify-center xl:flex 2xl:left-[6.5%]">
          <span className="contact-ring-ripple absolute h-20 w-20 rounded-full border border-[#f5447e]/45" />
          <span
            className="contact-ring-ripple absolute h-20 w-20 rounded-full border border-[#FF8E01]/40"
            style={{ animationDelay: "1.1s" }}
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#f5447e]/30 bg-white/85 text-[#080132] shadow-lg shadow-[#080132]/10 backdrop-blur-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="contact-phone-ring h-6 w-6 text-[#f5447e]"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
              <path d="M14.5 4.5a5 5 0 0 1 5 5" className="text-[#FF8E01]" />
              <path d="M14.5 1.5a8 8 0 0 1 8 8" className="text-[#FF8E01]" />
            </svg>
          </div>
        </div>

        {/* Left Bottom: Floating Inquiry Envelope & Signal Trail */}
        <div
          className="hero-float-slow absolute bottom-[18%] left-[3.5%] hidden items-center gap-3 xl:flex 2xl:left-[6.5%]"
          style={{ animationDelay: "0.7s" }}
        >
          <div className="relative flex h-12 w-12 items-center justify-center rounded-none border border-[#080132]/15 bg-white/85 text-[#080132] shadow-md shadow-[#080132]/10">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <rect x="3" y="5" width="18" height="14" rx="1" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#FF8E01]" />
          </div>
          <svg viewBox="0 0 64 24" className="hidden h-6 w-16 lg:block">
            <path
              d="M2 18 Q 28 2 62 12"
              fill="none"
              stroke="#f5447e"
              strokeOpacity="0.4"
              strokeWidth="1.6"
              strokeDasharray="5 7"
              className="network-signal-flow"
            />
          </svg>
        </div>

        {/* Right Top: Floating Inquiry Chat Bubble with Typing Dots */}
        <div className="hero-float-slow absolute right-[3.5%] top-[27%] hidden xl:block 2xl:right-[6.5%]">
          <div className="relative flex items-center gap-2 border border-[#FF8E01]/35 bg-white/90 px-4 py-3 shadow-lg shadow-[#080132]/10 backdrop-blur-sm">
            <span className="contact-dot-bounce h-2 w-2 rounded-full bg-[#f5447e]" />
            <span
              className="contact-dot-bounce h-2 w-2 rounded-full bg-[#FF8E01]"
              style={{ animationDelay: "180ms" }}
            />
            <span
              className="contact-dot-bounce h-2 w-2 rounded-full bg-[#080132]"
              style={{ animationDelay: "360ms" }}
            />
          </div>
        </div>

        {/* Right Bottom: Support Call / Send Inquiry Signal */}
        <div className="absolute bottom-[19%] right-[3.5%] hidden items-center justify-center xl:flex 2xl:right-[6.5%]">
          <span
            className="contact-ring-ripple absolute h-20 w-20 rounded-full border border-[#FF8E01]/45"
            style={{ animationDelay: "0.6s" }}
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#080132]/15 bg-white/85 text-[#080132] shadow-lg shadow-[#080132]/10">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 text-[#FF8E01]"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[960px]">
        {/* Intro copy tailored to Yaa Creations */}
        <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[#080132]/85 sm:text-base">
          Thank you for your interest in Yaa Creations&apos; services. Please
          provide the following information about your business needs to help us
          serve you better. This information will enable us to route your
          request to the appropriate person. You should receive a response
          within 48 hours.
        </p>

        {/* Main form card styled in brand #080132 with #f5447e & #FF8E01 accents */}
        <div className="relative mt-10 rounded-[4px] bg-[#080132] px-6 py-10 shadow-2xl shadow-[#080132]/20 sm:px-12 sm:py-14">
          {/* Decorative curved brand accents & animated signal rings inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[4px]"
          >
            <div className="contact-aurora-drift absolute -left-24 -top-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.34)_0%,rgba(245,68,126,0.08)_55%,transparent_75%)]" />
            <div
              className="contact-aurora-drift absolute -bottom-28 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.28)_0%,transparent_70%)]"
              style={{ animationDelay: "-4.5s" }}
            />

            {/* Orbiting geometric rings inside card backdrop */}
            <svg
              viewBox="0 0 800 500"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full opacity-30"
            >
              <circle
                cx="690"
                cy="90"
                r="140"
                fill="none"
                stroke="#f5447e"
                strokeWidth="1.1"
                strokeDasharray="6 14"
                className="network-signal-flow"
              />
              <circle
                cx="110"
                cy="420"
                r="160"
                fill="none"
                stroke="#FF8E01"
                strokeWidth="1.1"
                strokeDasharray="6 16"
                className="network-signal-flow"
                style={{ animationDelay: "-2s" }}
              />
            </svg>

            {/* Subtle pulsing phone-wave arcs in card corners */}
            <div className="absolute left-6 top-6 flex h-16 w-16 items-center justify-center opacity-35">
              <span className="contact-ring-ripple absolute h-14 w-14 rounded-full border border-[#f5447e]/45" />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="contact-phone-ring h-6 w-6 text-[#f5447e]/75"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
            </div>

            <div className="hero-float-slow absolute bottom-8 right-8 hidden items-center gap-1.5 opacity-30 sm:flex">
              <span className="contact-dot-bounce h-1.5 w-1.5 rounded-full bg-[#FF8E01]" />
              <span
                className="contact-dot-bounce h-1.5 w-1.5 rounded-full bg-[#f5447e]"
                style={{ animationDelay: "180ms" }}
              />
              <span
                className="contact-dot-bounce h-1.5 w-1.5 rounded-full bg-white"
                style={{ animationDelay: "360ms" }}
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-[780px]">
            <h1
              id="contact-form-heading"
              className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Contact us
            </h1>

            {submitted ? (
              <div className="mt-10 rounded-[4px] border border-[#FF8E01]/35 bg-white/[0.05] p-7 text-center backdrop-blur-sm sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF8E01] text-[#080132] shadow-lg shadow-[#FF8E01]/30">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 13 4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-white">
                  Thank you, {submitted.firstName}!
                </h2>
                <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-200/85">
                  Your business inquiry details have been captured. Click below
                  to open them in your email client, and our team will respond
                  within 48 hours.
                </p>

                <div className="mx-auto mt-6 max-w-md space-y-1.5 rounded-[4px] border border-white/10 bg-[#050021]/70 p-4 text-left text-xs text-slate-200">
                  <p>
                    <span className="font-semibold text-[#FF8E01]">Name:</span>{" "}
                    {submitted.firstName} {submitted.lastName}
                  </p>
                  <p>
                    <span className="font-semibold text-[#FF8E01]">Email:</span>{" "}
                    {submitted.email}
                  </p>
                  <p>
                    <span className="font-semibold text-[#FF8E01]">
                      Mobile:
                    </span>{" "}
                    {submitted.mobileNumber}
                  </p>
                  {submitted.jobTitle && (
                    <p>
                      <span className="font-semibold text-[#FF8E01]">
                        Job Title:
                      </span>{" "}
                      {submitted.jobTitle}
                    </p>
                  )}
                  {submitted.inquiryType && (
                    <p>
                      <span className="font-semibold text-[#FF8E01]">
                        Inquiry Type:
                      </span>{" "}
                      {submitted.inquiryType}
                    </p>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex h-11 items-center justify-center rounded-[4px] bg-[#FF8E01] px-8 font-display text-sm font-bold text-[#080132] shadow-md transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                  >
                    Send via Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-11 items-center justify-center rounded-[4px] border border-[#FF8E01]/60 px-7 font-display text-sm font-bold text-white transition-colors hover:bg-[#FF8E01]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-5"
              >
                {/* Row 1: First Name & Last Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="first-name" className="sr-only">
                      First Name
                    </label>
                    <input
                      id="first-name"
                      type="text"
                      required
                      placeholder="First Name *"
                      value={form.firstName}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          firstName: e.target.value,
                        }));
                        if (errors.firstName) {
                          setErrors((prev) => ({
                            ...prev,
                            firstName: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.firstName)}
                      className={fieldClasses}
                    />
                    {errors.firstName && (
                      <p role="alert" className="mt-1 text-xs text-[#FF8E01]">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="last-name" className="sr-only">
                      Last Name
                    </label>
                    <input
                      id="last-name"
                      type="text"
                      required
                      placeholder="Last Name *"
                      value={form.lastName}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          lastName: e.target.value,
                        }));
                        if (errors.lastName) {
                          setErrors((prev) => ({
                            ...prev,
                            lastName: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.lastName)}
                      className={fieldClasses}
                    />
                    {errors.lastName && (
                      <p role="alert" className="mt-1 text-xs text-[#FF8E01]">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email Address & Job Title */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email-address" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      className={fieldClasses}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#FF8E01]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="job-title" className="sr-only">
                      Job Title
                    </label>
                    <input
                      id="job-title"
                      type="text"
                      placeholder="Job Title"
                      value={form.jobTitle}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          jobTitle: e.target.value,
                        }))
                      }
                      className={fieldClasses}
                    />
                  </div>
                </div>

                {/* Row 3: Mobile Number & Select Inquiry Type */}
                <div className="relative z-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="mobile-number" className="sr-only">
                      Mobile Number
                    </label>
                    <input
                      id="mobile-number"
                      type="tel"
                      required
                      placeholder="Mobile Number *"
                      value={form.mobileNumber}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          mobileNumber: e.target.value,
                        }));
                        if (errors.mobileNumber) {
                          setErrors((prev) => ({
                            ...prev,
                            mobileNumber: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.mobileNumber)}
                      className={fieldClasses}
                    />
                    {errors.mobileNumber && (
                      <p role="alert" className="mt-1 text-xs text-[#FF8E01]">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  <BrandDropdown
                    id="inquiry-type"
                    label="Select Inquiry Type"
                    placeholder="Select Inquiry Type"
                    value={form.inquiryType}
                    options={INQUIRY_TYPES}
                    onChange={(inquiryType) =>
                      setForm((prev) => ({ ...prev, inquiryType }))
                    }
                  />
                </div>

                {/* Row 4: Message */}
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Message *"
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-y rounded-[4px] border border-transparent bg-white p-4 text-sm text-[#080132] placeholder:text-zinc-500 shadow-sm transition-all focus:border-[#FF8E01] focus:outline-none focus:ring-2 focus:ring-[#FF8E01]/40"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs text-[#FF8E01]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Checkboxes */}
                <div className="space-y-3 pt-2 text-xs text-slate-200 sm:text-sm">
                  <div>
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.agreePrivacy}
                        onChange={(e) => {
                          setForm((prev) => ({
                            ...prev,
                            agreePrivacy: e.target.checked,
                          }));
                          if (errors.agreePrivacy) {
                            setErrors((prev) => ({
                              ...prev,
                              agreePrivacy: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.agreePrivacy)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/40 bg-white accent-[#FF8E01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                      />
                      <span>
                        I confirm, I have read and agree to{" "}
                        <Link
                          href="/privacy-policy"
                          className="font-medium text-[#FF8E01] underline underline-offset-2 hover:text-white"
                        >
                          Yaa Creations&apos; Privacy Policy
                        </Link>{" "}
                        and consent to sharing my information.{" "}
                        <span className="text-[#FF8E01]">*</span>
                      </span>
                    </label>
                    {errors.agreePrivacy && (
                      <p role="alert" className="mt-1 pl-7 text-xs text-[#FF8E01]">
                        {errors.agreePrivacy}
                      </p>
                    )}
                  </div>

                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={form.receiveUpdates}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          receiveUpdates: e.target.checked,
                        }))
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/40 bg-white accent-[#FF8E01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                    />
                    <span>
                      I would like to receive alerts and updates from Yaa
                      Creations.
                    </span>
                  </label>
                </div>

                {/* Submit button */}
                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    className="inline-flex h-12 min-w-[170px] items-center justify-center rounded-[4px] bg-[#FF8E01] px-10 font-display text-base font-bold tracking-wide text-[#080132] shadow-lg shadow-[#FF8E01]/30 transition-all duration-300 hover:scale-[1.02] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
