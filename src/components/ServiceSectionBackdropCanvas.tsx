"use client";

import { useEffect, useRef } from "react";

interface ServiceSectionBackdropCanvasProps {
  theme: "light" | "dark";
  variant?: number;
}

interface AmbientNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  isAccent: boolean;
}

interface FloatingPolygon {
  xRatio: number;
  yOffset: number;
  speed: number;
  size: number;
  rotSpeed: number;
  sides: 3 | 4 | 6;
  phase: number;
  isAmber: boolean;
}

const NODE_COUNT = 22;
const POLYGON_COUNT = 10;

function createNodes(seedOffset: number): AmbientNode[] {
  const nodes: AmbientNode[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const angle = (i * 2.39996 + seedOffset * 1.1) % (Math.PI * 2);
    const rx = ((i * 37 + seedOffset * 19) % 100) / 100;
    const ry = ((i * 53 + seedOffset * 29) % 100) / 100;
    const speed = 0.015 + ((i % 5) * 0.003);
    nodes.push({
      x: rx,
      y: ry,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.8 + (i % 3) * 0.75,
      phase: i * 0.7 + seedOffset,
      isAccent: i % 3 !== 0,
    });
  }
  return nodes;
}

function createPolygons(seedOffset: number): FloatingPolygon[] {
  const sideChoices: readonly (3 | 4 | 6)[] = [4, 6, 3];
  const polygons: FloatingPolygon[] = [];
  for (let i = 0; i < POLYGON_COUNT; i++) {
    polygons.push({
      xRatio: (((i * 43 + seedOffset * 23) % 92) + 4) / 100,
      yOffset: ((i * 29 + seedOffset * 17) % 100) / 100,
      speed: 0.032 + (i % 4) * 0.009,
      size: 10 + (i % 4) * 4,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 3) * 0.12),
      sides: sideChoices[i % sideChoices.length],
      phase: i * 0.8 + seedOffset,
      isAmber: i % 2 === 0,
    });
  }
  return polygons;
}

/**
 * Animated ambient canvas backdrop for service catalog and tech stack bands.
 * Pauses animation off-screen and respects `prefers-reduced-motion`.
 */
export function ServiceSectionBackdropCanvas({
  theme,
  variant = 0,
}: ServiceSectionBackdropCanvasProps) {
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
    const nodes = createNodes(variant);
    const polygons = createPolygons(variant);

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
      const isLight = theme === "light";
      ctx.clearRect(0, 0, width, height);

      // Drifting ambient radial glow
      const gx = width * (0.28 + Math.sin(t * 0.32 + variant) * 0.14);
      const gy = height * (0.45 + Math.cos(t * 0.25 + variant) * 0.15);
      const glow = ctx.createRadialGradient(gx, gy, 10, gx, gy, 360);
      if (isLight) {
        glow.addColorStop(0, "rgba(255, 142, 1, 0.22)");
        glow.addColorStop(0.55, "rgba(245, 68, 126, 0.08)");
        glow.addColorStop(1, "rgba(245, 241, 232, 0)");
      } else {
        glow.addColorStop(0, "rgba(255, 142, 1, 0.16)");
        glow.addColorStop(0.55, "rgba(255, 142, 1, 0.04)");
        glow.addColorStop(1, "rgba(8, 1, 50, 0)");
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(gx, gy, 360, 0, Math.PI * 2);
      ctx.fill();

      // Subtle drifting dot matrix
      const spacing = 56;
      const driftX = (t * 8) % spacing;
      const driftY = (t * 4) % spacing;
      ctx.fillStyle = isLight
        ? "rgba(8, 1, 50, 0.13)"
        : "rgba(245, 241, 232, 0.075)";
      for (let x = -spacing + driftX; x < width + spacing; x += spacing) {
        for (let y = -spacing + driftY; y < height + spacing; y += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, isLight ? 1.3 : 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Floating rotating geometric polygons (hexagons, diamonds, triangles)
      for (const poly of polygons) {
        const progress = (poly.yOffset + t * poly.speed) % 1.2;
        const px = poly.xRatio * width + Math.sin(t * 0.65 + poly.phase) * 16;
        const py = height * (1.1 - progress);
        const rot = t * poly.rotSpeed + poly.phase;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.beginPath();
        for (let k = 0; k < poly.sides; k++) {
          const angle = (Math.PI * 2 * k) / poly.sides;
          const vx = Math.cos(angle) * poly.size;
          const vy = Math.sin(angle) * poly.size;
          if (k === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();

        if (poly.isAmber) {
          ctx.strokeStyle = isLight
            ? "rgba(255, 142, 1, 0.36)"
            : "rgba(255, 142, 1, 0.28)";
        } else {
          ctx.strokeStyle = isLight
            ? "rgba(8, 1, 50, 0.18)"
            : "rgba(245, 241, 232, 0.16)";
        }
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      // Subtle rising vertical light glints
      if (!reduceMotion) {
        for (let b = 0; b < 5; b++) {
          const bx = width * (((b * 21 + variant * 13 + 9) % 90 + 5) / 100);
          const bProg = ((t * (0.14 + b * 0.02) + b * 0.22) % 1.25);
          const headY = height * (1.12 - bProg);
          const tailY = headY + 64;
          const bGrad = ctx.createLinearGradient(bx, headY, bx, tailY);
          const rgb =
            b % 2 === 0
              ? "255, 142, 1"
              : isLight
                ? "8, 1, 50"
                : "245, 68, 126";
          bGrad.addColorStop(0, `rgba(${rgb}, ${isLight ? 0.35 : 0.42})`);
          bGrad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.strokeStyle = bGrad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(bx, headY);
          ctx.lineTo(bx, tailY);
          ctx.stroke();
        }
      }

      // Expanding pulse ripples
      if (!reduceMotion) {
        const ripples: Array<[number, number, string]> = isLight
          ? [
              [0.12, 0.26, "255, 142, 1"],
              [0.88, 0.74, "8, 1, 50"],
            ]
          : [
              [0.12, 0.26, "255, 142, 1"],
              [0.88, 0.74, "245, 68, 126"],
            ];
        ripples.forEach(([rx, ry, rgb], idx) => {
          for (let ring = 0; ring < 2; ring++) {
            const cycle = (t * 0.24 + idx * 0.4 + ring * 0.5) % 1;
            const rad = 10 + cycle * 90;
            const alpha = (1 - cycle) * (isLight ? 0.26 : 0.22);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(rx * width, ry * height, rad, 0, Math.PI * 2);
            ctx.stroke();
          }
        });
      }

      // Floating connected nodes
      const positions = nodes.map((node) => {
        const px = ((node.x + node.vx * t) % 1 + 1) % 1;
        const py = ((node.y + node.vy * t) % 1 + 1) % 1;
        return {
          x: px * width,
          y: py * height,
          node,
        };
      });

      const maxDist = isLight ? 175 : 155;
      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const dx = positions[i].x - positions[j].x;
          const dy = positions[i].y - positions[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isLight ? 0.26 : 0.14);
            ctx.strokeStyle =
              positions[i].node.isAccent || positions[j].node.isAccent
                ? `rgba(255, 142, 1, ${lineAlpha.toFixed(3)})`
                : isLight
                  ? `rgba(8, 1, 50, ${lineAlpha.toFixed(3)})`
                  : `rgba(245, 241, 232, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = isLight ? 1.25 : 1;
            ctx.beginPath();
            ctx.moveTo(positions[i].x, positions[i].y);
            ctx.lineTo(positions[j].x, positions[j].y);
            ctx.stroke();
          }
        }
      }

      for (const { x, y, node } of positions) {
        const pulse = 0.65 + 0.35 * Math.sin(t * 2 + node.phase);
        const r = isLight ? node.radius + 0.9 : node.radius;
        ctx.fillStyle = node.isAccent
          ? `rgba(255, 142, 1, ${(pulse * (isLight ? 0.8 : 0.6)).toFixed(3)})`
          : isLight
            ? `rgba(8, 1, 50, ${(pulse * 0.42).toFixed(3)})`
            : `rgba(245, 241, 232, ${(pulse * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        if (isLight && node.isAccent) {
          ctx.strokeStyle = `rgba(255, 142, 1, ${(pulse * 0.32).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, r + 3.5, 0, Math.PI * 2);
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
  }, [theme, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
