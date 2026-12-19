"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Maximum tilt in degrees. */
  max?: number;
}

/**
 * Perspective card that tilts toward the pointer and shows a moving glare.
 * Styling lives in `.tilt-card` (globals.css) and is disabled for reduced motion.
 */
export function TiltCard({ children, className = "", style, max = 8 }: TiltCardProps) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-rx", `${(0.5 - py) * max * 2}deg`);
    el.style.setProperty("--tilt-ry", `${(px - 0.5) * max * 2}deg`);
    el.style.setProperty("--glare-x", `${px * 100}%`);
    el.style.setProperty("--glare-y", `${py * 100}%`);
  };

  const handleLeave = (event: MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--tilt-ry", "0deg");
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={`tilt-card ${className}`}
    >
      {children}
      <span aria-hidden="true" className="tilt-card-glare" />
    </div>
  );
}
