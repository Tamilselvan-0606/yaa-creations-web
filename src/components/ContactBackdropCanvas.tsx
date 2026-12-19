"use client";

import { useEffect, useRef } from "react";

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  kind: "pink" | "orange" | "navy";
  pulseOffset: number;
}

interface RadarCenter {
  xRatio: number;
  yRatio: number;
  maxRadius: number;
  speed: number;
  color: string;
}

const NODE_COUNT = 44;
const CONNECTION_DIST = 165;
const POINTER_DIST = 210;

const RADAR_CENTERS: RadarCenter[] = [
  { xRatio: 0.12, yRatio: 0.34, maxRadius: 185, speed: 0.55, color: "245, 68, 126" },
  { xRatio: 0.88, yRatio: 0.68, maxRadius: 205, speed: -0.45, color: "255, 142, 1" },
];

function createNodes(width: number, height: number): ConstellationNode[] {
  const kinds: ConstellationNode["kind"][] = ["pink", "orange", "navy"];
  const nodes: ConstellationNode[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const s1 = Math.sin(i * 12.9898 + 4.14) * 43758.5453;
    const s2 = Math.sin(i * 78.233 + 1.73) * 24634.6345;
    const s3 = Math.sin(i * 39.425 + 7.91) * 19283.4712;
    const rx = s1 - Math.floor(s1);
    const ry = s2 - Math.floor(s2);
    const angle = (s3 - Math.floor(s3)) * Math.PI * 2;
    const speed = 18 + (i % 5) * 6;

    nodes.push({
      x: rx * width,
      y: ry * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 2.2 + (i % 3) * 1.1,
      kind: kinds[i % 3],
      pulseOffset: i * 0.45,
    });
  }
  return nodes;
}

interface ContactBackdropCanvasProps {
  theme?: "light" | "dark";
}

function getKindRgb(
  kind: ConstellationNode["kind"],
  theme: "light" | "dark"
): string {
  if (kind === "pink") return "245, 68, 126";
  if (kind === "orange") return "255, 142, 1";
  return theme === "dark" ? "226, 232, 240" : "8, 1, 50";
}

export function ContactBackdropCanvas({
  theme = "light",
}: ContactBackdropCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodesRef = useRef<ConstellationNode[] | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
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

      if (!nodesRef.current) {
        nodesRef.current = createNodes(width, height);
      } else {
        for (const node of nodesRef.current) {
          node.x = Math.min(Math.max(node.x, 0), width);
          node.y = Math.min(Math.max(node.y, 0), height);
        }
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      pointerRef.current = { x, y, active: inside };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const drawFrame = (t: number, dt: number, animate: boolean) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const nodes = nodesRef.current;
      if (width === 0 || height === 0 || !nodes) return;

      ctx.clearRect(0, 0, width, height);

      const fadeTarget =
        theme === "dark" ? "rgba(8, 1, 49, 0)" : "rgba(245, 241, 232, 0)";

      // 1. Subtle breathing ambient aurora glows
      const glowA = ctx.createRadialGradient(
        width * (0.16 + Math.sin(t * 0.35) * 0.04),
        height * (0.3 + Math.cos(t * 0.28) * 0.05),
        0,
        width * 0.16,
        height * 0.3,
        Math.max(width, height) * 0.28
      );
      glowA.addColorStop(
        0,
        theme === "dark"
          ? "rgba(245, 68, 126, 0.14)"
          : "rgba(245, 68, 126, 0.13)"
      );
      glowA.addColorStop(1, fadeTarget);
      ctx.fillStyle = glowA;
      ctx.fillRect(0, 0, width, height);

      const glowB = ctx.createRadialGradient(
        width * (0.85 + Math.cos(t * 0.3) * 0.04),
        height * (0.72 + Math.sin(t * 0.34) * 0.05),
        0,
        width * 0.85,
        height * 0.72,
        Math.max(width, height) * 0.3
      );
      glowB.addColorStop(
        0,
        theme === "dark"
          ? "rgba(255, 142, 1, 0.12)"
          : "rgba(255, 142, 1, 0.14)"
      );
      glowB.addColorStop(1, fadeTarget);
      ctx.fillStyle = glowB;
      ctx.fillRect(0, 0, width, height);

      // 2. Rotating radar sonar sweep & concentric orbital arcs (light backdrop only)
      if (theme !== "dark") {
        for (const radar of RADAR_CENTERS) {
          const cx = radar.xRatio * width;
          const cy = radar.yRatio * height;
          const sweepAngle = t * radar.speed;

          // Concentric dashed orbital rings
          ctx.save();
          for (let rIdx = 1; rIdx <= 3; rIdx++) {
            const r = (radar.maxRadius / 3) * rIdx;
            ctx.strokeStyle = `rgba(${radar.color}, ${0.22 - rIdx * 0.04})`;
            ctx.lineWidth = 1.2;
            ctx.setLineDash(rIdx === 2 ? [6, 10] : []);
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.setLineDash([]);

          // Sweeping radar wedge
          const wedgeGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radar.maxRadius);
          wedgeGrad.addColorStop(0, `rgba(${radar.color}, 0.18)`);
          wedgeGrad.addColorStop(1, `rgba(${radar.color}, 0)`);
          ctx.fillStyle = wedgeGrad;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, radar.maxRadius, sweepAngle, sweepAngle + 0.75);
          ctx.closePath();
          ctx.fill();

          // Sweeping leading edge beam
          ctx.strokeStyle = `rgba(${radar.color}, 0.35)`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(
            cx + Math.cos(sweepAngle + 0.75) * radar.maxRadius,
            cy + Math.sin(sweepAngle + 0.75) * radar.maxRadius
          );
          ctx.stroke();
          ctx.restore();
        }
      }

      const activeCount = theme === "dark" ? Math.min(18, nodes.length) : nodes.length;
      const speedScale = theme === "dark" ? 0.45 : 1;
      const maxConnectDist = theme === "dark" ? 130 : CONNECTION_DIST;

      // 3. Move constellation nodes smoothly with edge bounce
      if (animate) {
        for (let i = 0; i < activeCount; i++) {
          const node = nodes[i];
          node.x += node.vx * speedScale * dt;
          node.y += node.vy * speedScale * dt;

          if (node.x < 0) {
            node.x = 0;
            node.vx = Math.abs(node.vx);
          } else if (node.x > width) {
            node.x = width;
            node.vx = -Math.abs(node.vx);
          }

          if (node.y < 0) {
            node.y = 0;
            node.vy = Math.abs(node.vy);
          } else if (node.y > height) {
            node.y = height;
            node.vy = -Math.abs(node.vy);
          }
        }
      }

      // 4. Draw dynamic constellation links + travelling signal sparks
      for (let i = 0; i < activeCount; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < activeCount; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxConnectDist) {
            const strength = 1 - dist / maxConnectDist;
            const rgb =
              a.kind === "navy"
                ? getKindRgb(b.kind, theme)
                : getKindRgb(a.kind, theme);
            ctx.strokeStyle = `rgba(${rgb}, ${strength * (theme === "dark" ? 0.12 : 0.28)})`;
            ctx.lineWidth = theme === "dark" ? 0.9 : 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Spark gliding on stronger edges (light theme only)
            if (theme !== "dark" && (i + j) % 5 === 0 && strength > 0.35) {
              const sparkT = (t * 0.55 + (i * 0.17 + j * 0.11)) % 1;
              const sx = a.x + dx * sparkT;
              const sy = a.y + dy * sparkT;
              ctx.fillStyle = `rgba(${rgb}, ${strength * 0.75})`;
              ctx.beginPath();
              ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Interactive cursor links
        const pointer = pointerRef.current;
        if (pointer.active) {
          const pdx = pointer.x - a.x;
          const pdy = pointer.y - a.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < POINTER_DIST) {
            const pStrength = 1 - pDist / POINTER_DIST;
            ctx.strokeStyle = `rgba(245, 68, 126, ${pStrength * (theme === "dark" ? 0.16 : 0.38)})`;
            ctx.lineWidth = theme === "dark" ? 1 : 1.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // 5. Draw pulsing constellation nodes
      for (let i = 0; i < activeCount; i++) {
        const node = nodes[i];
        const rgb = getKindRgb(node.kind, theme);
        const pulse = 0.65 + 0.35 * Math.sin(t * 2.4 + node.pulseOffset);

        ctx.fillStyle = `rgba(${rgb}, ${(theme === "dark" ? 0.05 : 0.14) * pulse})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * (theme === "dark" ? 2.2 : 3.1), 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${rgb}, ${theme === "dark" ? 0.22 + 0.12 * pulse : 0.55 + 0.3 * pulse})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, theme === "dark" ? node.radius * 0.75 : node.radius, 0, Math.PI * 2);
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
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
