"use client";

import { useEffect, useRef } from "react";

interface HeroBackdropCanvasProps {
  isPlaying: boolean;
  sceneIndex: number;
}

interface LightStreak {
  xRatio: number;
  yRatio: number;
  length: number;
  speed: number;
  isGold: boolean;
  alpha: number;
}

function createLightStreaks(): LightStreak[] {
  const streaks: LightStreak[] = [];
  for (let i = 0; i < 28; i++) {
    const seedA = Math.sin(i * 19.13 + 1.7) * 43758.5453;
    const seedB = Math.sin(i * 47.91 + 3.2) * 19341.1234;
    const fracA = seedA - Math.floor(seedA);
    const fracB = seedB - Math.floor(seedB);

    streaks.push({
      xRatio: fracA,
      yRatio: fracB,
      length: 45 + (i % 5) * 24,
      speed: 0.08 + (i % 4) * 0.045,
      isGold: i % 5 === 0,
      alpha: 0.28 + (i % 3) * 0.16,
    });
  }
  return streaks;
}

const AURORA_BEAMS = [
  { xOffset: 0.22, widthRatio: 0.34, speed: 0.35, colorA: "rgba(245, 68, 126, 0.34)", colorB: "rgba(245, 68, 126, 0.06)" },
  { xOffset: 0.5, widthRatio: 0.42, speed: -0.28, colorA: "rgba(255, 142, 1, 0.24)", colorB: "rgba(245, 68, 126, 0.06)" },
  { xOffset: 0.78, widthRatio: 0.32, speed: 0.42, colorA: "rgba(255, 142, 1, 0.28)", colorB: "rgba(255, 142, 1, 0.05)" },
  { xOffset: 0.62, widthRatio: 0.28, speed: -0.32, colorA: "rgba(245, 68, 126, 0.24)", colorB: "rgba(8, 1, 50, 0.14)" },
] as const;

export function HeroBackdropCanvas({ isPlaying, sceneIndex }: HeroBackdropCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(0);
  const sceneRef = useRef(sceneIndex);
  const streaksRef = useRef<LightStreak[] | null>(null);

  useEffect(() => {
    sceneRef.current = sceneIndex;
  }, [sceneIndex]);

  useEffect(() => {
    if (!streaksRef.current) {
      streaksRef.current = createLightStreaks();
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let lastTimestamp = performance.now();

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (phase: number, dt: number, advance: boolean) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      const streaks = streaksRef.current;
      if (!streaks) return;

      // Deep midnight indigo background (#080132)
      const baseBg = ctx.createLinearGradient(0, 0, 0, height);
      baseBg.addColorStop(0, "#050021");
      baseBg.addColorStop(0.55, "#080132");
      baseBg.addColorStop(1, "#030016");
      ctx.fillStyle = baseBg;
      ctx.fillRect(0, 0, width, height);

      // 1. Volumetric drifting aurora light beams
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < AURORA_BEAMS.length; i++) {
        const beam = AURORA_BEAMS[i];
        const sway = Math.sin(phase * beam.speed + i * 1.4) * width * 0.08;
        const centerX = width * beam.xOffset + sway;
        const beamW = width * beam.widthRatio;
        const tilt = Math.cos(phase * 0.25 + i) * 70;

        const grad = ctx.createLinearGradient(centerX - beamW * 0.5, 0, centerX + beamW * 0.5 + tilt, height);
        grad.addColorStop(0, "rgba(0, 0, 0, 0)");
        grad.addColorStop(0.32, beam.colorA);
        grad.addColorStop(0.68, beam.colorB);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(centerX - beamW * 0.35, 0);
        ctx.lineTo(centerX + beamW * 0.35, 0);
        ctx.lineTo(centerX + beamW * 0.6 + tilt, height);
        ctx.lineTo(centerX - beamW * 0.6 + tilt, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Infinite scrolling 3D perspective floor grid
      const horizonY = height * 0.52;
      const vpX = width * 0.5;
      ctx.save();
      ctx.strokeStyle =
        sceneRef.current === 2 ? "rgba(255, 142, 1, 0.24)" : "rgba(245, 68, 126, 0.2)";
      ctx.lineWidth = 1;

      // Perspective radiating lines
      const gridCols = 18;
      for (let i = -gridCols; i <= gridCols; i++) {
        const bottomX = vpX + i * (width / 12);
        const topX = vpX + i * (width / 70);
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Scrolling horizontal depth lines
      const rowCount = 12;
      const scrollOffset = (phase * 0.55) % 1;
      for (let r = 0; r < rowCount; r++) {
        const t = (r + scrollOffset) / rowCount;
        // Exponential spacing gives authentic 3D perspective depth
        const depthY = horizonY + Math.pow(t, 2.3) * (height - horizonY);
        ctx.globalAlpha = Math.min(1, t * 1.15) * 0.7;
        ctx.beginPath();
        ctx.moveTo(0, depthY);
        ctx.lineTo(width, depthY);
        ctx.stroke();
      }
      ctx.restore();

      // Horizon soft glow line
      const horizonGlow = ctx.createLinearGradient(0, horizonY - 24, 0, horizonY + 24);
      horizonGlow.addColorStop(0, "rgba(245, 68, 126, 0)");
      horizonGlow.addColorStop(0.5, "rgba(245, 68, 126, 0.2)");
      horizonGlow.addColorStop(1, "rgba(255, 142, 1, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, horizonY - 24, width, 48);

      // 3. Rising vertical data light streaks
      for (const streak of streaks) {
        if (advance) {
          streak.yRatio -= streak.speed * dt;
          if (streak.yRatio < -0.2) {
            streak.yRatio = 1.15;
          }
        }

        const sx = streak.xRatio * width;
        const sy = streak.yRatio * height;
        const streakGrad = ctx.createLinearGradient(sx, sy, sx, sy + streak.length);
        const rgb = streak.isGold ? "255, 142, 1" : "245, 68, 126";
        streakGrad.addColorStop(0, `rgba(${rgb}, ${streak.alpha})`);
        streakGrad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = streak.isGold ? 1.8 : 1.3;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx, sy + streak.length);
        ctx.stroke();
      }
    };

    resizeCanvas();
    drawFrame(phaseRef.current, 0, false);

    const observer = new ResizeObserver(() => {
      resizeCanvas();
      drawFrame(phaseRef.current, 0, false);
    });
    observer.observe(canvas);

    const renderLoop = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      if (isPlaying) {
        phaseRef.current += dt;
        drawFrame(phaseRef.current, dt, true);
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(renderLoop);
    }

    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
