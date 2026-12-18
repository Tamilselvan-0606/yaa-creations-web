"use client";

import Link from "next/link";
import { useState } from "react";
import { LightSectionBackdropCanvas } from "./LightSectionBackdropCanvas";
import { useInView } from "./useInView";

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A focused MVP or business website takes weeks, while larger platforms with many integrations take months. Either way we deliver in sprints, so you see working software regularly rather than waiting for one big reveal.",
  },
  {
    q: "How much does custom software cost?",
    a: "It depends on scope. Projects range from under US$5,000 for focused tools to over US$50,000 for enterprise platforms. After a short discovery call we give you a clear, itemised estimate with no hidden costs.",
  },
  {
    q: "Who owns the source code and intellectual property?",
    a: "You do. On final payment, full ownership of the source code, designs and documentation transfers to you. We're happy to sign an NDA before any detailed discussion.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We serve clients across India, Singapore and Canada, with sales contacts in each region and working hours that overlap for regular calls and demos.",
  },
  {
    q: "Can you add AI to our existing software?",
    a: "Absolutely. We integrate chatbots, document processing, retrieval-augmented generation (RAG) and predictive models into existing ERPs, CRMs and apps through secure APIs, often without replacing what already works.",
  },
  {
    q: "What happens after launch?",
    a: "We offer maintenance and support plans covering monitoring, security patches, bug fixes and new features, so your software stays fast, secure and up to date.",
  },
  {
    q: "Which technologies do you use?",
    a: "React, Angular, Next.js, Node.js, .NET, Java, Python and PHP on the web; React Native and Flutter for mobile; AWS, Azure and Google Cloud; and MySQL, PostgreSQL and MongoDB for data. We pick what fits your project.",
  },
] as const;

export function ServicesFaqSection() {
  const [sectionRef, inView] = useInView<HTMLElement>(0.12);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="services-faq-heading"
      className="relative isolate w-full overflow-hidden bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-24"
    >
      <LightSectionBackdropCanvas variant="blueprint" />

      <div className="relative z-10 mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] text-[#f5447e] transition-all duration-700 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            FAQs
          </p>
          <h2
            id="services-faq-heading"
            className={`mt-3 text-3xl leading-tight tracking-tight text-[#080132] transition-all delay-100 duration-700 sm:text-4xl lg:text-[2.75rem] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Questions we <span className="text-[#FF8E01]">hear often.</span>
          </h2>
          <div
            className={`about-float-card mt-8 rounded-[6px] bg-[#080132] p-7 text-white shadow-2xl shadow-[#080132]/25 transition-all delay-200 duration-700 ${
              inView ? "opacity-100" : "opacity-0"
            }`}
          >
            <h3 className="text-2xl">Still have questions?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
              Tell us about your project and a consultant will get back to you.
            </p>
            <Link
              href="/contact"
              className="relative mt-6 inline-flex h-11 items-center justify-center overflow-hidden rounded-[4px] bg-[#FF8E01] px-6 font-display text-sm font-bold uppercase tracking-wider text-[#080132] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <span
                aria-hidden="true"
                className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <span className="relative z-10">Book a consultation</span>
            </Link>
          </div>
        </div>

        <ul className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = open === idx;
            return (
              <li
                key={faq.q}
                style={{ transitionDelay: inView ? `${150 + idx * 70}ms` : "0ms" }}
                className={`overflow-hidden rounded-[6px] border bg-white transition-all duration-700 ${
                  isOpen ? "border-[#FF8E01]/60 shadow-xl shadow-[#080132]/10" : "border-[#080132]/10"
                } ${inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${idx}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${idx}`}
                    onClick={() => setOpen(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg text-[#080132] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF8E01] sm:text-xl"
                  >
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                        isOpen ? "rotate-[135deg] bg-[#FF8E01] text-[#080132]" : "bg-[#080132] text-white"
                      }`}
                    >
                      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M8 3v10M3 8h10" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${idx}`}
                  role="region"
                  aria-labelledby={`faq-q-${idx}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-6 pb-6 text-sm leading-relaxed text-[#080132]/75 transition-all duration-500 sm:text-base ${
                        isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                      }`}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
