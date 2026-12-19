"use client";

import { useEffect, useRef } from "react";

export function AboutBackdropCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let rafId = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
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

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
    };

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      const t = reduceMotion ? 0 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Soft volumetric ambient glows drifting smoothly
      const gx1 = width * (0.72 + Math.sin(t * 0.35) * 0.05 + (pointerX - 0.5) * 0.04);
      const gy1 = height * (0.48 + Math.cos(t * 0.28) * 0.06 + (pointerY - 0.5) * 0.04);
      const glow1 = ctx.createRadialGradient(gx1, gy1, 10, gx1, gy1, 360);
      glow1.addColorStop(0, "rgba(255, 142, 1, 0.22)");
      glow1.addColorStop(0.45, "rgba(255, 142, 1, 0.07)");
      glow1.addColorStop(1, "rgba(8, 1, 50, 0)");
      ctx.fillStyle = glow1;
      ctx.beginPath();
      ctx.arc(gx1, gy1, 360, 0, Math.PI * 2);
      ctx.fill();

      const gx2 = width * (0.24 + Math.cos(t * 0.3) * 0.06);
      const gy2 = height * (0.3 + Math.sin(t * 0.24) * 0.08);
      const glow2 = ctx.createRadialGradient(gx2, gy2, 10, gx2, gy2, 300);
      glow2.addColorStop(0, "rgba(245, 241, 232, 0.08)");
      glow2.addColorStop(1, "rgba(8, 1, 50, 0)");
      ctx.fillStyle = glow2;
      ctx.beginPath();
      ctx.arc(gx2, gy2, 300, 0, Math.PI * 2);
      ctx.fill();

      // 14 layered harmonic silk ribbon strands sweeping cleanly across the canvas
      const strandCount = 14;
      const step = 14;
      for (let s = 0; s < strandCount; s++) {
        const ratio = s / (strandCount - 1);
        const isAmber = s % 3 !== 0;
        const alpha = isAmber
          ? 0.07 + Math.sin(ratio * Math.PI) * 0.14
          : 0.04 + Math.sin(ratio * Math.PI) * 0.08;

        ctx.strokeStyle = isAmber
          ? `rgba(255, 142, 1, ${alpha.toFixed(3)})`
          : `rgba(245, 241, 232, ${alpha.toFixed(3)})`;
        ctx.lineWidth = isAmber ? 1.25 : 0.9;
        ctx.beginPath();

        const baseOffset = (ratio - 0.5) * 95;
        const phaseShift = s * 0.26;
        const pointerTilt = (pointerY - 0.5) * 28 * (ratio - 0.5);

        for (let x = 0; x <= width; x += step) {
          const nx = x / width;
          const wave1 = Math.sin(nx * 5.2 - t * 0.72 + phaseShift) * (28 + ratio * 16);
          const wave2 = Math.cos(nx * 2.8 + t * 0.45 - phaseShift * 0.6) * 22;
          const diag = (0.5 - nx) * height * 0.22;
          const y = height * 0.56 + baseOffset + wave1 + wave2 + diag + pointerTilt;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      draw(now);
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      startTime = performance.now();
      if (reduceMotion) draw(startTime);
      else rafId = window.requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);

    if (reduceMotion) draw(performance.now());
    else rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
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
