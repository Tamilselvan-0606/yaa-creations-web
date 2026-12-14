"use client";

import { useEffect, useRef } from "react";

interface Star {
  xRatio: number;
  yRatio: number;
  radius: number;
  phase: number;
  speed: number;
  isAmber: boolean;
  driftX: number;
  driftY: number;
}

interface FlightArc {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  speed: number;
  offset: number;
  isAmber: boolean;
}

function createStars(): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < 110; i++) {
    const s1 = Math.sin(i * 19.31 + 1.7) * 43758.5453;
    const s2 = Math.sin(i * 37.93 + 3.1) * 19341.1234;
    const angle = (i * 2.39996) % (Math.PI * 2);
    stars.push({
      xRatio: s1 - Math.floor(s1),
      yRatio: s2 - Math.floor(s2),
      radius: 0.9 + (i % 3) * 0.65,
      phase: i * 0.85,
      speed: 1.4 + (i % 5) * 0.45,
      isAmber: i % 3 === 0,
      driftX: Math.cos(angle) * 0.004,
      driftY: Math.sin(angle) * 0.004,
    });
  }
  return stars;
}

const FLIGHT_ARCS: readonly FlightArc[] = [
  { x0: 0.02, y0: 0.22, cx: 0.28, cy: 0.03, x1: 0.56, y1: 0.14, speed: 0.18, offset: 0.0, isAmber: true },
  { x0: 0.98, y0: 0.24, cx: 0.74, cy: 0.04, x1: 0.48, y1: 0.15, speed: 0.15, offset: 0.45, isAmber: false },
  { x0: 0.03, y0: 0.82, cx: 0.14, cy: 0.48, x1: 0.08, y1: 0.1, speed: 0.17, offset: 0.2, isAmber: true },
  { x0: 0.96, y0: 0.84, cx: 0.86, cy: 0.48, x1: 0.93, y1: 0.12, speed: 0.14, offset: 0.65, isAmber: true },
  { x0: 0.1, y0: 0.95, cx: 0.5, cy: 0.85, x1: 0.9, y1: 0.93, speed: 0.13, offset: 0.35, isAmber: false },
  { x0: 0.01, y0: 0.52, cx: 0.09, cy: 0.34, x1: 0.16, y1: 0.18, speed: 0.19, offset: 0.75, isAmber: false },
  { x0: 0.99, y0: 0.55, cx: 0.91, cy: 0.36, x1: 0.84, y1: 0.16, speed: 0.16, offset: 0.12, isAmber: true },
  { x0: 0.22, y0: 0.06, cx: 0.5, cy: 0.16, x1: 0.78, y1: 0.06, speed: 0.14, offset: 0.55, isAmber: true },
];

function evalQuadBezier(
  p0: number,
  pc: number,
  p1: number,
  t: number
): number {
  const u = 1 - t;
  return u * u * p0 + 2 * u * t * pc + t * t * p1;
}

/**
 * Animated deep-space twinkling starfield, drifting nebula halos,
 * and curved global satellite flight-arc backdrop for GlobalPresenceSection.
 */
export function GlobalPresenceBackdropCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[] | null>(null);

  useEffect(() => {
    if (!starsRef.current) starsRef.current = createStars();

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
      const stars = starsRef.current;
      if (width === 0 || height === 0 || !stars) return;

      const t = reduceMotion ? 0 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // 1. Soft drifting warm amber & magenta nebula halos around outer frame
      const neb1X = width * (0.12 + Math.sin(t * 0.25) * 0.05);
      const neb1Y = height * (0.28 + Math.cos(t * 0.2) * 0.06);
      const neb1 = ctx.createRadialGradient(neb1X, neb1Y, 10, neb1X, neb1Y, 320);
      neb1.addColorStop(0, "rgba(255, 142, 1, 0.14)");
      neb1.addColorStop(1, "rgba(8, 1, 49, 0)");
      ctx.fillStyle = neb1;
      ctx.beginPath();
      ctx.arc(neb1X, neb1Y, 320, 0, Math.PI * 2);
      ctx.fill();

      const neb2X = width * (0.88 + Math.cos(t * 0.22) * 0.05);
      const neb2Y = height * (0.72 + Math.sin(t * 0.28) * 0.06);
      const neb2 = ctx.createRadialGradient(neb2X, neb2Y, 10, neb2X, neb2Y, 340);
      neb2.addColorStop(0, "rgba(245, 68, 126, 0.12)");
      neb2.addColorStop(1, "rgba(8, 1, 49, 0)");
      ctx.fillStyle = neb2;
      ctx.beginPath();
      ctx.arc(neb2X, neb2Y, 340, 0, Math.PI * 2);
      ctx.fill();

      // 2. Twinkling & gently drifting starfield with subtle constellation links
      const starPts = stars.map((star) => ({
        x: (((star.xRatio + star.driftX * t) % 1 + 1) % 1) * width,
        y: (((star.yRatio + star.driftY * t) % 1 + 1) % 1) * height,
        star,
      }));

      for (let i = 0; i < starPts.length; i += 3) {
        const a = starPts[i];
        const b = starPts[(i + 1) % starPts.length];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          const lineAlpha = (1 - dist / 130) * 0.14;
          ctx.strokeStyle = `rgba(255, 142, 1, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const { x, y, star } of starPts) {
        const twinkle =
          0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * star.speed + star.phase));

        ctx.fillStyle = star.isAmber
          ? `rgba(255, 142, 1, ${(twinkle * 0.85).toFixed(3)})`
          : `rgba(245, 241, 232, ${(twinkle * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Curved satellite / flight trajectory arcs with traveling comet heads & landing ripples
      for (const arc of FLIGHT_ARCS) {
        const x0 = arc.x0 * width;
        const y0 = arc.y0 * height;
        const cx = arc.cx * width;
        const cy = arc.cy * height;
        const x1 = arc.x1 * width;
        const y1 = arc.y1 * height;

        ctx.strokeStyle = arc.isAmber
          ? "rgba(255, 142, 1, 0.18)"
          : "rgba(245, 68, 126, 0.16)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.stroke();
        ctx.setLineDash([]);

        if (reduceMotion) continue;

        const headT = (t * arc.speed + arc.offset) % 1;
        const tailSpan = 0.18;
        const tailT = Math.max(0, headT - tailSpan);

        const steps = 14;
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const st = tailT + ((headT - tailT) * s) / steps;
          const px = evalQuadBezier(x0, cx, x1, st);
          const py = evalQuadBezier(y0, cy, y1, st);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const hx = evalQuadBezier(x0, cx, x1, headT);
        const hy = evalQuadBezier(y0, cy, y1, headT);
        const tx = evalQuadBezier(x0, cx, x1, tailT);
        const ty = evalQuadBezier(y0, cy, y1, tailT);

        const tailGrad = ctx.createLinearGradient(tx, ty, hx, hy);
        if (arc.isAmber) {
          tailGrad.addColorStop(0, "rgba(255, 142, 1, 0)");
          tailGrad.addColorStop(1, "rgba(255, 142, 1, 0.95)");
        } else {
          tailGrad.addColorStop(0, "rgba(245, 68, 126, 0)");
          tailGrad.addColorStop(1, "rgba(245, 68, 126, 0.9)");
        }
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Glowing satellite head
        const headGlow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 11);
        headGlow.addColorStop(
          0,
          arc.isAmber ? "rgba(255, 225, 150, 1)" : "rgba(255, 195, 225, 1)"
        );
        headGlow.addColorStop(
          0.45,
          arc.isAmber ? "rgba(255, 142, 1, 0.5)" : "rgba(245, 68, 126, 0.5)"
        );
        headGlow.addColorStop(1, "rgba(8, 1, 49, 0)");
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(hx, hy, 11, 0, Math.PI * 2);
        ctx.fill();

        // Subtle expanding orbital landing ripple at destination
        const rippleProgress = (headT + 0.15) % 1;
        if (rippleProgress < 0.45) {
          const rNorm = rippleProgress / 0.45;
          const rRad = 4 + rNorm * 22;
          const rAlpha = (1 - rNorm) * 0.32;
          ctx.strokeStyle = arc.isAmber
            ? `rgba(255, 142, 1, ${rAlpha.toFixed(3)})`
            : `rgba(245, 68, 126, ${rAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(x1, y1, rRad, 0, Math.PI * 2);
          ctx.stroke();
        }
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
