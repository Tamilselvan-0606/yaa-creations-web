"use client";

import { useEffect, useState } from "react";

/** Thin gradient bar fixed to the top of the viewport showing read progress. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const value = total > 0 ? -rect.top / total : 1;
      setProgress(Math.min(Math.max(value, 0), 1));
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
      <div
        className="h-full origin-left bg-gradient-to-r from-[#FF8E01] to-[#f5447e] shadow-[0_0_10px_rgba(255,142,1,0.7)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/** Table of contents that highlights the heading currently being read. */
export function ArticleToc({ headings }: { headings: { id: string; text: string }[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "0px 0px -65% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="On this page">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#080132]/50">On this page</p>
      <ol className="mt-4 space-y-1 border-l-2 border-[#080132]/10">
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={active ? "location" : undefined}
                className={`-ml-[2px] block border-l-2 py-1.5 pl-4 text-sm transition-all duration-300 ${
                  active
                    ? "border-[#FF8E01] font-semibold text-[#080132]"
                    : "border-transparent text-[#080132]/60 hover:translate-x-1 hover:text-[#080132]"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
