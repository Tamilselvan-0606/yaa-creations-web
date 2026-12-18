"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  );
}

/**
 * Returns 0..1 describing how far an anchor line (a fraction of the viewport
 * height) has travelled through the referenced element. Always 1 when the
 * user prefers reduced motion.
 */
export function useScrollProgress<T extends HTMLElement>(anchor = 0.6) {
  const ref = useRef<T | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const value = (window.innerHeight * anchor - rect.top) / rect.height;
      setScrollProgress(Math.min(Math.max(value, 0), 1));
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
  }, [anchor, prefersReducedMotion]);

  return [ref, prefersReducedMotion ? 1 : scrollProgress] as const;
}
