"use client";

import { useEffect, useRef } from "react";

interface SidePhoneCard {
  xRatio: number;
  baseYRatio: number;
  width: number;
  height: number;
  tilt: number;
  phase: number;
  isAmber: boolean;
}

interface SignalBeacon {
  xRatio: number;
  yRatio: number;
  phase: number;
  dirAngle: number;
  isAmber: boolean;
}

interface AppTile {
  xRatio: number;
  yOffset: number;
  speed: number;
  size: number;
  phase: number;
  hasBadge: boolean;
}

const SIDE_PHONES: readonly SidePhoneCard[] = [
  { xRatio: 0.065, baseYRatio: 0.34, width: 52, height: 96, tilt: -0.1, phase: 0.2, isAmber: false },
  { xRatio: 0.115, baseYRatio: 0.72, width: 42, height: 78, tilt: 0.09, phase: 1.8, isAmber: true },
  { xRatio: 0.93, baseYRatio: 0.3, width: 50, height: 92, tilt: 0.1, phase: 2.7, isAmber: true },
  { xRatio: 0.89, baseYRatio: 0.74, width: 44, height: 82, tilt: -0.08, phase: 4.1, isAmber: false },
];

const SIGNAL_BEACONS: readonly SignalBeacon[] = [
  { xRatio: 0.13, yRatio: 0.22, phase: 0.0, dirAngle: -Math.PI / 4, isAmber: true },
  { xRatio: 0.87, yRatio: 0.56, phase: 0.4, dirAngle: (-3 * Math.PI) / 4, isAmber: false },
  { xRatio: 0.08, yRatio: 0.84, phase: 0.72, dirAngle: Math.PI / 4, isAmber: true },
];

const APP_TILES: readonly AppTile[] = [
  { xRatio: 0.04, yOffset: 0.56, speed: 0.048, size: 22, phase: 0.5, hasBadge: true },
  { xRatio: 0.15, yOffset: 0.15, speed: 0.042, size: 18, phase: 1.9, hasBadge: false },
  { xRatio: 0.85, yOffset: 0.18, speed: 0.046, size: 20, phase: 2.8, hasBadge: true },
  { xRatio: 0.95, yOffset: 0.62, speed: 0.052, size: 22, phase: 3.7, hasBadge: true },
];

interface EdgeTrack {
  pts: Array<[number, number]>;
  speed: number;
  offset: number;
  isAmber: boolean;
}

const EDGE_TRACKS: readonly EdgeTrack[] = [
  { pts: [[0.02, 0.14], [0.12, 0.14], [0.12, 0.52], [0.05, 0.52]], speed: 0.22, offset: 0.1, isAmber: true },
  { pts: [[0.98, 0.16], [0.88, 0.16], [0.88, 0.54], [0.95, 0.54]], speed: 0.19, offset: 0.5, isAmber: false },
  { pts: [[0.03, 0.88], [0.14, 0.88], [0.14, 0.64]], speed: 0.2, offset: 0.3, isAmber: false },
  { pts: [[0.97, 0.88], [0.86, 0.88], [0.86, 0.64]], speed: 0.21, offset: 0.7, isAmber: true },
];

function samplePath(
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
      return [
        scaled[i][0] + (scaled[i + 1][0] - scaled[i][0]) * localT,
        scaled[i][1] + (scaled[i + 1][1] - scaled[i][1]) * localT,
      ];
    }
    target -= segLengths[i];
  }

  return [scaled[0][0], scaled[0][1]];
}

/**
 * Animated mobile-themed canvas backdrop for Mobile App Development:
 * outer-margin floating device wireframes with live screen bars, wireless signal
 * arcs, app notification tiles, and touch-tap ripples over #F5F1E8.
 */
export function MobileSectionBackdropCanvas() {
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

      // 1. Soft warm radial ambient wash on outer edges
      const g1 = ctx.createRadialGradient(
        width * 0.08,
        height * 0.35,
        10,
        width * 0.08,
        height * 0.35,
        280
      );
      g1.addColorStop(0, "rgba(255, 142, 1, 0.18)");
      g1.addColorStop(1, "rgba(245, 241, 232, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.92,
        height * 0.68,
        10,
        width * 0.92,
        height * 0.68,
        300
      );
      g2.addColorStop(0, "rgba(245, 68, 126, 0.11)");
      g2.addColorStop(1, "rgba(245, 241, 232, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle drifting touch-grid dots
      const spacing = 56;
      const driftX = (t * 6) % spacing;
      const driftY = (t * 4) % spacing;
      ctx.fillStyle = "rgba(8, 1, 50, 0.12)";
      for (let x = -spacing + driftX; x < width + spacing; x += spacing) {
        for (let y = -spacing + driftY; y < height + spacing; y += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Mobile API / sync tracks along left and right outer margins
      for (const track of EDGE_TRACKS) {
        ctx.strokeStyle = track.isAmber
          ? "rgba(255, 142, 1, 0.32)"
          : "rgba(8, 1, 50, 0.16)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        track.pts.forEach(([px, py], idx) => {
          const x = px * width;
          const y = py * height;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        if (!reduceMotion) {
          const [sx, sy] = samplePath(
            track.pts,
            width,
            height,
            t * track.speed + track.offset
          );
          ctx.fillStyle = track.isAmber
            ? "rgba(255, 142, 1, 0.95)"
            : "rgba(8, 1, 50, 0.75)";
          ctx.beginPath();
          ctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Expanding wireless / 5G signal wave arcs
      if (!reduceMotion) {
        for (const beacon of SIGNAL_BEACONS) {
          const bx = beacon.xRatio * width;
          const by = beacon.yRatio * height;
          const rgb = beacon.isAmber ? "255, 142, 1" : "8, 1, 50";

          ctx.fillStyle = `rgba(${rgb}, 0.75)`;
          ctx.beginPath();
          ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
          ctx.fill();

          for (let arcIdx = 0; arcIdx < 3; arcIdx++) {
            const cycle = (t * 0.35 + beacon.phase + arcIdx * 0.33) % 1;
            const r = 10 + cycle * 66;
            const alpha = (1 - cycle) * 0.48;
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(
              bx,
              by,
              r,
              beacon.dirAngle - Math.PI / 3.2,
              beacon.dirAngle + Math.PI / 3.2
            );
            ctx.stroke();
          }
        }
      }

      // 5. Floating app icon tiles with notification dots along margins
      for (const tile of APP_TILES) {
        const progress = (tile.yOffset + t * tile.speed) % 1.2;
        const tx = tile.xRatio * width + Math.sin(t * 0.8 + tile.phase) * 10;
        const ty = height * (1.1 - progress);
        const s = tile.size;

        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(Math.sin(t * 0.6 + tile.phase) * 0.14);

        ctx.beginPath();
        ctx.roundRect(-s / 2, -s / 2, s, s, 5);
        ctx.strokeStyle = tile.hasBadge
          ? "rgba(255, 142, 1, 0.5)"
          : "rgba(8, 1, 50, 0.25)";
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = tile.hasBadge
          ? "rgba(255, 142, 1, 0.2)"
          : "rgba(8, 1, 50, 0.1)";
        ctx.beginPath();
        ctx.roundRect(-s * 0.26, -s * 0.26, s * 0.52, s * 0.52, 2.5);
        ctx.fill();

        if (tile.hasBadge) {
          const pulse = 0.7 + 0.3 * Math.sin(t * 3 + tile.phase);
          ctx.fillStyle = `rgba(245, 68, 126, ${(pulse * 0.92).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s / 2 - 1, -s / 2 + 1, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 6. Floating smartphone UI blueprint silhouettes on outer left/right edges
      if (width >= 900) {
        for (const phone of SIDE_PHONES) {
          const bobY = Math.sin(t * 1.1 + phone.phase) * 10;
          const px = phone.xRatio * width;
          const py = phone.baseYRatio * height + bobY;
          const w = phone.width;
          const h = phone.height;

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(phone.tilt + Math.sin(t * 0.6 + phone.phase) * 0.04);

          ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
          ctx.strokeStyle = phone.isAmber
            ? "rgba(255, 142, 1, 0.55)"
            : "rgba(8, 1, 50, 0.26)";
          ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.roundRect(-w / 2, -h / 2, w, h, 8);
          ctx.fill();
          ctx.stroke();

          // Dynamic island notch
          ctx.fillStyle = phone.isAmber
            ? "rgba(255, 142, 1, 0.65)"
            : "rgba(8, 1, 50, 0.35)";
          ctx.beginPath();
          ctx.roundRect(-w * 0.2, -h / 2 + 5, w * 0.4, 3, 1.5);
          ctx.fill();

          // Hero app banner inside wireframe
          ctx.fillStyle = phone.isAmber
            ? "rgba(255, 142, 1, 0.26)"
            : "rgba(8, 1, 50, 0.14)";
          ctx.beginPath();
          ctx.roundRect(-w * 0.36, -h * 0.28, w * 0.72, h * 0.22, 3);
          ctx.fill();

          // Animated scrolling UI rows inside phone
          for (let r = 0; r < 3; r++) {
            const rowPulse = 0.55 + 0.45 * Math.sin(t * 2.2 + phone.phase + r * 0.8);
            ctx.fillStyle = phone.isAmber
              ? `rgba(255, 142, 1, ${(rowPulse * 0.35).toFixed(3)})`
              : `rgba(8, 1, 50, ${(rowPulse * 0.2).toFixed(3)})`;
            ctx.beginPath();
            ctx.roundRect(
              -w * 0.36,
              h * 0.02 + r * 10,
              w * (0.72 - r * 0.1),
              5.5,
              2
            );
            ctx.fill();
          }

          // Touch-tap ripple inside phone screen
          if (!reduceMotion) {
            const tapCycle = (t * 0.45 + phone.phase * 0.3) % 1;
            const tapR = 3 + tapCycle * 14;
            const tapAlpha = (1 - tapCycle) * 0.45;
            ctx.strokeStyle = phone.isAmber
              ? `rgba(255, 142, 1, ${tapAlpha.toFixed(3)})`
              : `rgba(245, 68, 126, ${tapAlpha.toFixed(3)})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(w * 0.1, h * 0.24, tapR, 0, Math.PI * 2);
            ctx.stroke();
          }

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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
