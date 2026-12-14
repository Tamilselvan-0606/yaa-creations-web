"use client";

import { useEffect, useRef } from "react";

interface BokehOrb {
  xRatio: number;
  yRatio: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  isWarm: boolean;
  isHex: boolean;
  alpha: number;
}

interface LightMote {
  xRatio: number;
  yRatio: number;
  size: number;
  speed: number;
  phase: number;
  alpha: number;
}

function createBokehOrbs(): BokehOrb[] {
  const orbs: BokehOrb[] = [];
  for (let i = 0; i < 18; i++) {
    const s1 = Math.sin(i * 23.17 + 1.3) * 43758.5453;
    const s2 = Math.sin(i * 41.89 + 2.7) * 19341.1234;
    const rx = s1 - Math.floor(s1);
    const ry = s2 - Math.floor(s2);
    orbs.push({
      xRatio: rx,
      yRatio: ry,
      radius: 18 + (i % 5) * 12,
      vx: (i % 2 === 0 ? 1 : -1) * (0.004 + (i % 3) * 0.002),
      vy: -(0.008 + (i % 4) * 0.003),
      phase: i * 0.7,
      isWarm: i % 3 !== 0,
      isHex: i % 4 === 0,
      alpha: 0.12 + (i % 3) * 0.05,
    });
  }
  return orbs;
}

function createLightMotes(): LightMote[] {
  const motes: LightMote[] = [];
  for (let i = 0; i < 34; i++) {
    const s1 = Math.sin(i * 15.73 + 4.1) * 32145.6789;
    const s2 = Math.sin(i * 53.21 + 0.9) * 27182.8182;
    motes.push({
      xRatio: s1 - Math.floor(s1),
      yRatio: s2 - Math.floor(s2),
      size: 1.2 + (i % 3) * 0.8,
      speed: 0.015 + (i % 5) * 0.006,
      phase: i * 0.5,
      alpha: 0.35 + (i % 4) * 0.12,
    });
  }
  return motes;
}

function drawHexagon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function GalleryBackdropCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbsRef = useRef<BokehOrb[] | null>(null);
  const motesRef = useRef<LightMote[] | null>(null);

  useEffect(() => {
    if (!orbsRef.current) orbsRef.current = createBokehOrbs();
    if (!motesRef.current) motesRef.current = createLightMotes();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let lastTimestamp = performance.now();
    let elapsed = 0;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number, dt: number, animate: boolean) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const orbs = orbsRef.current;
      const motes = motesRef.current;
      if (width === 0 || height === 0 || !orbs || !motes) return;

      // Deep #080132 studio base
      ctx.clearRect(0, 0, width, height);

      // 1. Soft breathing studio spotlight from upper-left & warm lower-left aura
      const spotX = width * (0.14 + Math.sin(t * 0.35) * 0.04);
      const spotY = height * (0.22 + Math.cos(t * 0.3) * 0.04);
      const spotGrad = ctx.createRadialGradient(
        spotX,
        spotY,
        0,
        spotX,
        spotY,
        Math.max(width, height) * 0.42
      );
      spotGrad.addColorStop(0, "rgba(255, 142, 1, 0.2)");
      spotGrad.addColorStop(0.45, "rgba(255, 142, 1, 0.06)");
      spotGrad.addColorStop(1, "rgba(8, 1, 50, 0)");
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Flowing translucent silk light ribbons sweeping gently across the canvas
      const ribbonCount = 4;
      for (let r = 0; r < ribbonCount; r++) {
        const yCenter = height * (0.24 + r * 0.19);
        const amp = 32 + r * 10;
        const freq = 0.0028 + r * 0.0005;
        const speed = (r % 2 === 0 ? 1 : -1) * (0.45 + r * 0.1);

        const grad = ctx.createLinearGradient(0, yCenter - amp, width, yCenter + amp);
        if (r % 2 === 0) {
          grad.addColorStop(0, "rgba(255, 142, 1, 0.24)");
          grad.addColorStop(0.55, "rgba(255, 142, 1, 0.1)");
          grad.addColorStop(1, "rgba(245, 241, 232, 0.04)");
        } else {
          grad.addColorStop(0, "rgba(245, 241, 232, 0.12)");
          grad.addColorStop(0.5, "rgba(255, 142, 1, 0.14)");
          grad.addColorStop(1, "rgba(255, 142, 1, 0.03)");
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 18) {
          const y =
            yCenter +
            Math.sin(x * freq + t * speed + r) * amp +
            Math.cos(x * freq * 0.55 - t * speed * 0.6) * (amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 3. Drifting out-of-focus camera bokeh orbs
      for (const orb of orbs) {
        if (animate) {
          orb.xRatio += orb.vx * dt;
          orb.yRatio += orb.vy * dt;
          if (orb.yRatio < -0.15) orb.yRatio = 1.15;
          if (orb.xRatio < -0.1) orb.xRatio = 1.1;
          if (orb.xRatio > 1.1) orb.xRatio = -0.1;
        }

        const cx = orb.xRatio * width;
        const cy = orb.yRatio * height;
        const breathe = 0.78 + 0.22 * Math.sin(t * 1.3 + orb.phase);
        const rgb = orb.isWarm ? "255, 142, 1" : "245, 241, 232";
        const a = orb.alpha * breathe;

        const orbGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.radius);
        orbGrad.addColorStop(0, `rgba(${rgb}, ${a * 0.9})`);
        orbGrad.addColorStop(0.75, `rgba(${rgb}, ${a * 0.35})`);
        orbGrad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = orbGrad;
        if (orb.isHex) {
          drawHexagon(ctx, cx, cy, orb.radius);
          ctx.fill();
          ctx.strokeStyle = `rgba(${rgb}, ${a * 0.9})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(cx, cy, orb.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(${rgb}, ${a * 0.75})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      // 4. Floating studio dust motes
      for (const m of motes) {
        if (animate) {
          m.yRatio -= m.speed * dt;
          if (m.yRatio < -0.05) m.yRatio = 1.05;
        }

        const mx = (m.xRatio + Math.sin(t * 0.8 + m.phase) * 0.008) * width;
        const my = m.yRatio * height;
        const twinkle = 0.5 + 0.5 * Math.sin(t * 2.2 + m.phase);
        ctx.fillStyle = `rgba(255, 142, 1, ${m.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resizeCanvas();
    drawFrame(elapsed, 0, false);

    const observer = new ResizeObserver(() => {
      resizeCanvas();
      drawFrame(elapsed, 0, false);
    });
    observer.observe(canvas);

    if (!prefersReducedMotion) {
      const renderLoop = (now: number) => {
        const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
        lastTimestamp = now;
        elapsed += dt;
        drawFrame(elapsed, dt, true);
        animationFrameId = requestAnimationFrame(renderLoop);
      };
      animationFrameId = requestAnimationFrame(renderLoop);
    }

    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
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
