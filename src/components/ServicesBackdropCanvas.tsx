"use client";

import { useEffect, useRef } from "react";

interface CircuitTrace {
  points: Array<[number, number]>;
  speed: number;
  offset: number;
  isAccent: boolean;
}

const CIRCUIT_TRACES: readonly CircuitTrace[] = [
  {
    points: [
      [0.04, 0.18],
      [0.24, 0.18],
      [0.32, 0.3],
      [0.58, 0.3],
    ],
    speed: 0.14,
    offset: 0.1,
    isAccent: true,
  },
  {
    points: [
      [0.96, 0.16],
      [0.74, 0.16],
      [0.64, 0.34],
      [0.46, 0.34],
    ],
    speed: 0.12,
    offset: 0.55,
    isAccent: false,
  },
  {
    points: [
      [0.02, 0.78],
      [0.28, 0.78],
      [0.38, 0.62],
      [0.62, 0.62],
    ],
    speed: 0.16,
    offset: 0.32,
    isAccent: true,
  },
  {
    points: [
      [0.98, 0.82],
      [0.72, 0.82],
      [0.62, 0.68],
      [0.36, 0.68],
    ],
    speed: 0.13,
    offset: 0.78,
    isAccent: false,
  },
  {
    points: [
      [0.18, 0.04],
      [0.18, 0.44],
      [0.28, 0.54],
      [0.28, 0.94],
    ],
    speed: 0.11,
    offset: 0.45,
    isAccent: true,
  },
  {
    points: [
      [0.84, 0.05],
      [0.84, 0.42],
      [0.74, 0.52],
      [0.74, 0.95],
    ],
    speed: 0.15,
    offset: 0.2,
    isAccent: true,
  },
];

function samplePolyline(
  pts: Array<[number, number]>,
  width: number,
  height: number,
  tNorm: number
): [number, number] {
  const scaled = pts.map(([px, py]) => [px * width, py * height] as const);
  const segLengths: number[] = [];
  let total = 0;

  for (let i = 0; i < scaled.length - 1; i++) {
    const len = Math.hypot(
      scaled[i + 1][0] - scaled[i][0],
      scaled[i + 1][1] - scaled[i][1]
    );
    segLengths.push(len);
    total += len;
  }

  let target = (tNorm % 1) * total;
  for (let i = 0; i < segLengths.length; i++) {
    if (target <= segLengths[i] || i === segLengths.length - 1) {
      const localT = segLengths[i] > 0 ? target / segLengths[i] : 0;
      const x =
        scaled[i][0] + (scaled[i + 1][0] - scaled[i][0]) * localT;
      const y =
        scaled[i][1] + (scaled[i + 1][1] - scaled[i][1]) * localT;
      return [x, y];
    }
    target -= segLengths[i];
  }

  return [scaled[0][0], scaled[0][1]];
}

export function ServicesBackdropCanvas() {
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

      // Interactive warm glow following pointer subtly
      const gx = width * (0.7 + (pointerX - 0.5) * 0.08);
      const gy = height * (0.48 + (pointerY - 0.5) * 0.08);
      const glow = ctx.createRadialGradient(gx, gy, 15, gx, gy, 360);
      glow.addColorStop(0, "rgba(255, 142, 1, 0.2)");
      glow.addColorStop(0.55, "rgba(255, 142, 1, 0.05)");
      glow.addColorStop(1, "rgba(8, 1, 50, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(gx, gy, 360, 0, Math.PI * 2);
      ctx.fill();

      // Subtle isometric perspective floor grid lines along lower third
      ctx.strokeStyle = "rgba(245, 241, 232, 0.04)";
      ctx.lineWidth = 1;
      const horizonY = height * 0.62;
      const centerX = width * 0.5;
      ctx.beginPath();
      for (let i = -8; i <= 8; i++) {
        ctx.moveTo(centerX + i * 75, horizonY);
        ctx.lineTo(centerX + i * 240, height);
      }
      for (let r = 0; r < 6; r++) {
        const ratio = ((r / 6 + (t * 0.06) % (1 / 6)) % 1);
        const y = horizonY + ratio * ratio * (height - horizonY);
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Circuit PCB traces and glowing energy packets
      for (const trace of CIRCUIT_TRACES) {
        ctx.strokeStyle = trace.isAccent
          ? "rgba(255, 142, 1, 0.22)"
          : "rgba(245, 241, 232, 0.14)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        trace.points.forEach(([px, py], idx) => {
          const x = px * width;
          const y = py * height;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Circuit corner terminal pads
        for (const [px, py] of trace.points) {
          ctx.fillStyle = trace.isAccent
            ? "rgba(255, 142, 1, 0.45)"
            : "rgba(245, 241, 232, 0.3)";
          ctx.beginPath();
          ctx.arc(px * width, py * height, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Traveling signal packet
        const pos = samplePolyline(
          trace.points,
          width,
          height,
          t * trace.speed + trace.offset
        );
        const packetGlow = ctx.createRadialGradient(
          pos[0],
          pos[1],
          0,
          pos[0],
          pos[1],
          14
        );
        packetGlow.addColorStop(
          0,
          trace.isAccent
            ? "rgba(255, 142, 1, 0.98)"
            : "rgba(245, 241, 232, 0.9)"
        );
        packetGlow.addColorStop(
          0.45,
          trace.isAccent
            ? "rgba(255, 142, 1, 0.35)"
            : "rgba(245, 241, 232, 0.25)"
        );
        packetGlow.addColorStop(1, "rgba(8, 1, 50, 0)");
        ctx.fillStyle = packetGlow;
        ctx.beginPath();
        ctx.arc(pos[0], pos[1], 14, 0, Math.PI * 2);
        ctx.fill();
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
