"use client";

import { useEffect, useRef } from "react";

interface LightStreak {
  xRatio: number;
  yOffset: number;
  speed: number;
  length: number;
  isAmber: boolean;
}

interface BokehOrb {
  xRatio: number;
  yOffset: number;
  speed: number;
  swayAmp: number;
  radius: number;
  phase: number;
  isAccent: boolean;
}

interface RadarBeacon {
  xRatio: number;
  yRatio: number;
  phase: number;
  maxRadius: number;
}

const STREAKS: readonly LightStreak[] = [
  { xRatio: 0.08, yOffset: 0.2, speed: 0.14, length: 90, isAmber: true },
  { xRatio: 0.19, yOffset: 0.75, speed: 0.11, length: 70, isAmber: false },
  { xRatio: 0.34, yOffset: 0.45, speed: 0.16, length: 110, isAmber: true },
  { xRatio: 0.52, yOffset: 0.85, speed: 0.12, length: 85, isAmber: false },
  { xRatio: 0.68, yOffset: 0.3, speed: 0.15, length: 100, isAmber: true },
  { xRatio: 0.82, yOffset: 0.65, speed: 0.13, length: 75, isAmber: false },
  { xRatio: 0.93, yOffset: 0.15, speed: 0.17, length: 95, isAmber: true },
];

const BOKEH_ORBS: readonly BokehOrb[] = [
  { xRatio: 0.12, yOffset: 0.85, speed: 0.045, swayAmp: 18, radius: 18, phase: 0.2, isAccent: true },
  { xRatio: 0.27, yOffset: 0.35, speed: 0.038, swayAmp: 24, radius: 26, phase: 1.4, isAccent: false },
  { xRatio: 0.43, yOffset: 0.68, speed: 0.052, swayAmp: 16, radius: 14, phase: 2.6, isAccent: true },
  { xRatio: 0.61, yOffset: 0.2, speed: 0.04, swayAmp: 22, radius: 24, phase: 3.8, isAccent: true },
  { xRatio: 0.76, yOffset: 0.78, speed: 0.048, swayAmp: 20, radius: 20, phase: 4.9, isAccent: false },
  { xRatio: 0.89, yOffset: 0.48, speed: 0.042, swayAmp: 15, radius: 16, phase: 5.7, isAccent: true },
];

const BEACONS: readonly RadarBeacon[] = [
  { xRatio: 0.18, yRatio: 0.28, phase: 0, maxRadius: 110 },
  { xRatio: 0.84, yRatio: 0.36, phase: 0.33, maxRadius: 130 },
  { xRatio: 0.5, yRatio: 0.74, phase: 0.66, maxRadius: 140 },
];

/**
 * Animated radar beacon ripples, rising light streaks, and floating bokeh
 * backdrop for the Contact page's Global Presence & Corporate Address sections.
 */
export function ContactLocationsBackdropCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let isVisible = true;
    let rafId = 0;
    let startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      const t = reduceMotion ? 0 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural vertical grid tracks
      ctx.strokeStyle = "rgba(245, 241, 232, 0.035)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const streak of STREAKS) {
        const x = streak.xRatio * width;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      ctx.stroke();

      // Rising vertical light beams along the tracks
      for (const streak of STREAKS) {
        const x = streak.xRatio * width;
        const progress = (streak.yOffset + t * streak.speed) % 1.25;
        const headY = height * (1.12 - progress);
        const tailY = headY + streak.length;

        const grad = ctx.createLinearGradient(x, headY, x, tailY);
        if (streak.isAmber) {
          grad.addColorStop(0, "rgba(255, 142, 1, 0.5)");
          grad.addColorStop(1, "rgba(255, 142, 1, 0)");
        } else {
          grad.addColorStop(0, "rgba(245, 68, 126, 0.42)");
          grad.addColorStop(1, "rgba(245, 68, 126, 0)");
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x, headY);
        ctx.lineTo(x, tailY);
        ctx.stroke();
      }

      // Expanding global location radar ripples
      for (const beacon of BEACONS) {
        const bx = beacon.xRatio * width;
        const by = beacon.yRatio * height;
        for (let ring = 0; ring < 2; ring++) {
          const cycle = (t * 0.24 + beacon.phase + ring * 0.5) % 1;
          const r = 10 + cycle * beacon.maxRadius;
          const alpha = (1 - cycle) * 0.18;
          ctx.strokeStyle = `rgba(255, 142, 1, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(bx, by, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Gently rising soft bokeh light orbs
      for (const orb of BOKEH_ORBS) {
        const progress = (orb.yOffset + t * orb.speed) % 1.2;
        const y = height * (1.1 - progress);
        const x = orb.xRatio * width + Math.sin(t * 0.8 + orb.phase) * orb.swayAmp;

        const orbGlow = ctx.createRadialGradient(x, y, 0, x, y, orb.radius);
        if (orb.isAccent) {
          orbGlow.addColorStop(0, "rgba(255, 142, 1, 0.24)");
          orbGlow.addColorStop(0.55, "rgba(255, 142, 1, 0.08)");
          orbGlow.addColorStop(1, "rgba(8, 1, 49, 0)");
        } else {
          orbGlow.addColorStop(0, "rgba(245, 68, 126, 0.2)");
          orbGlow.addColorStop(0.55, "rgba(245, 68, 126, 0.06)");
          orbGlow.addColorStop(1, "rgba(8, 1, 49, 0)");
        }

        ctx.fillStyle = orbGlow;
        ctx.beginPath();
        ctx.arc(x, y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (reduceMotion) {
        draw(startTime);
        return;
      }
      if (!isVisible) return;
      const tick = (now: number) => {
        draw(now);
        if (!reduceMotion && isVisible) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      startTime = performance.now();
      startLoop();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) startLoop();
        else window.cancelAnimationFrame(rafId);
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(canvas);

    motionQuery.addEventListener("change", onMotionChange);
    startLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
