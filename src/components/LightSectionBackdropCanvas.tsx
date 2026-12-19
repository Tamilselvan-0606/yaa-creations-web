"use client";

import { useEffect, useRef } from "react";

interface LightSectionBackdropCanvasProps {
  variant: "blueprint" | "diamonds";
}

interface FloatingShape {
  xRatio: number;
  yOffset: number;
  speed: number;
  size: number;
  rotSpeed: number;
  phase: number;
  tone: "navy" | "amber" | "pink";
}

const SHAPES: readonly FloatingShape[] = [
  { xRatio: 0.06, yOffset: 0.2, speed: 0.045, size: 22, rotSpeed: 0.35, phase: 0.2, tone: "navy" },
  { xRatio: 0.14, yOffset: 0.72, speed: 0.055, size: 16, rotSpeed: -0.45, phase: 1.1, tone: "amber" },
  { xRatio: 0.24, yOffset: 0.45, speed: 0.038, size: 28, rotSpeed: 0.28, phase: 2.3, tone: "pink" },
  { xRatio: 0.38, yOffset: 0.88, speed: 0.05, size: 18, rotSpeed: -0.4, phase: 3.1, tone: "navy" },
  { xRatio: 0.56, yOffset: 0.16, speed: 0.042, size: 24, rotSpeed: 0.32, phase: 4.0, tone: "amber" },
  { xRatio: 0.72, yOffset: 0.82, speed: 0.052, size: 20, rotSpeed: -0.36, phase: 4.8, tone: "navy" },
  { xRatio: 0.85, yOffset: 0.32, speed: 0.046, size: 26, rotSpeed: 0.3, phase: 5.5, tone: "amber" },
  { xRatio: 0.94, yOffset: 0.68, speed: 0.058, size: 17, rotSpeed: -0.48, phase: 0.9, tone: "pink" },
];

function getToneStroke(tone: FloatingShape["tone"], alpha: number): string {
  if (tone === "amber") return `rgba(255, 142, 1, ${alpha})`;
  if (tone === "pink") return `rgba(245, 68, 126, ${alpha})`;
  return `rgba(8, 1, 50, ${alpha})`;
}

/**
 * High-contrast geometric animated backdrop designed specifically for light #F5F1E8 sections.
 */
export function LightSectionBackdropCanvas({
  variant,
}: LightSectionBackdropCanvasProps) {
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

      if (variant === "blueprint") {
        // 1. Soft drifting warm aurora washes on #F5F1E8
        const aur1X = width * (0.14 + Math.sin(t * 0.35) * 0.08);
        const aur1Y = height * (0.3 + Math.cos(t * 0.28) * 0.12);
        const aur1 = ctx.createRadialGradient(aur1X, aur1Y, 10, aur1X, aur1Y, 320);
        aur1.addColorStop(0, "rgba(255, 142, 1, 0.18)");
        aur1.addColorStop(0.55, "rgba(255, 142, 1, 0.05)");
        aur1.addColorStop(1, "rgba(245, 241, 232, 0)");
        ctx.fillStyle = aur1;
        ctx.beginPath();
        ctx.arc(aur1X, aur1Y, 320, 0, Math.PI * 2);
        ctx.fill();

        const aur2X = width * (0.86 + Math.cos(t * 0.3) * 0.08);
        const aur2Y = height * (0.7 + Math.sin(t * 0.24) * 0.12);
        const aur2 = ctx.createRadialGradient(aur2X, aur2Y, 10, aur2X, aur2Y, 340);
        aur2.addColorStop(0, "rgba(245, 68, 126, 0.12)");
        aur2.addColorStop(0.55, "rgba(8, 1, 50, 0.05)");
        aur2.addColorStop(1, "rgba(245, 241, 232, 0)");
        ctx.fillStyle = aur2;
        ctx.beginPath();
        ctx.arc(aur2X, aur2Y, 340, 0, Math.PI * 2);
        ctx.fill();

        // 2. Sweeping animated honeycomb hexagon wave across the ivory backdrop
        const hexR = 28;
        const hexW = Math.sqrt(3) * hexR;
        const hexH = 1.5 * hexR;
        const cols = Math.ceil(width / hexW) + 2;
        const rows = Math.ceil(height / hexH) + 2;

        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const cx = col * hexW + (row % 2 === 1 ? hexW / 2 : 0) - hexW / 2;
            const cy = row * hexH;
            const wave = Math.sin(cx * 0.008 + cy * 0.006 - t * 1.45);
            const intensity = Math.max(0, wave);

            if (intensity < 0.08) continue;

            const scale = 0.72 + intensity * 0.24;
            const r = hexR * 0.84 * scale;

            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const angle = (Math.PI / 3) * k - Math.PI / 6;
              const hx = cx + Math.cos(angle) * r;
              const hy = cy + Math.sin(angle) * r;
              if (k === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();

            const isAmberPeak = intensity > 0.65;
            ctx.strokeStyle = isAmberPeak
              ? `rgba(255, 142, 1, ${(intensity * 0.42).toFixed(3)})`
              : `rgba(8, 1, 50, ${(intensity * 0.14).toFixed(3)})`;
            ctx.lineWidth = isAmberPeak ? 1.5 : 1;
            ctx.stroke();

            if (isAmberPeak) {
              ctx.fillStyle = `rgba(255, 142, 1, ${((intensity - 0.65) * 0.18).toFixed(3)})`;
              ctx.fill();
            }
          }
        }
      } else {
        // "diamonds" variant: High-contrast pulsing rings & rotating diamond geometry
        // 1. Subtle drifting dot matrix in deep navy
        const spacing = 52;
        const driftX = (t * 8) % spacing;
        const driftY = (t * 4) % spacing;
        ctx.fillStyle = "rgba(8, 1, 50, 0.11)";
        for (let x = -spacing + driftX; x < width + spacing; x += spacing) {
          for (let y = -spacing + driftY; y < height + spacing; y += spacing) {
            ctx.beginPath();
            ctx.arc(x, y, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 2. Expanding concentric ripple rings on left & right margins
        const anchors: Array<[number, number, string]> = [
          [0.11, 0.34, "255, 142, 1"],
          [0.89, 0.66, "8, 1, 50"],
          [0.14, 0.78, "245, 68, 126"],
        ];
        anchors.forEach(([ax, ay, rgb], idx) => {
          for (let ring = 0; ring < 2; ring++) {
            const cycle = (t * 0.25 + idx * 0.33 + ring * 0.5) % 1;
            const r = 12 + cycle * 95;
            const alpha = (1 - cycle) * 0.28;
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(ax * width, ay * height, r, 0, Math.PI * 2);
            ctx.stroke();
          }
        });

        // 3. Rotating floating diamond frames & center dots
        for (const shape of SHAPES) {
          const progress = (shape.yOffset + t * shape.speed) % 1.2;
          const x = shape.xRatio * width + Math.cos(t * 0.6 + shape.phase) * 16;
          const y = height * (1.1 - progress);
          const rot = Math.PI / 4 + t * shape.rotSpeed + shape.phase;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.strokeStyle = getToneStroke(
            shape.tone,
            shape.tone === "navy" ? 0.18 : 0.38
          );
          ctx.lineWidth = 1.6;
          ctx.strokeRect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
          ctx.fillStyle = getToneStroke(shape.tone, 0.45);
          ctx.beginPath();
          ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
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
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
