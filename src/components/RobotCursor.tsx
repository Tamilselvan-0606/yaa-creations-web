"use client";

import { useEffect, useId, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, label, summary';

/**
 * Global custom cursor that replaces the system pointer with an animated,
 * 3D-styled friendly waving robot everywhere across fine-pointer devices.
 */
export function RobotCursor() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const botRef = useRef<HTMLDivElement | null>(null);
  const clickStageRef = useRef<HTMLDivElement | null>(null);
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const wrapper = wrapperRef.current;
    const bot = botRef.current;
    const clickStage = clickStageRef.current;
    if (!wrapper || !bot || !clickStage) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let prevX = -100;
    let tilt = 0;
    let visible = false;
    let rafId = 0;

    const updateInteractiveState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        bot.dataset.interactive = "false";
        return;
      }
      bot.dataset.interactive = target.closest(INTERACTIVE_SELECTOR)
        ? "true"
        : "false";
    };

    const tick = () => {
      const follow = reducedMotion ? 1 : 0.42;
      currentX += (targetX - currentX) * follow;
      currentY += (targetY - currentY) * follow;

      const vx = targetX - prevX;
      prevX = targetX;

      if (reducedMotion) {
        tilt = 0;
      } else {
        const desiredTilt = Math.max(-14, Math.min(14, vx * 0.75));
        tilt += (desiredTilt - tilt) * 0.25;
      }

      wrapper.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      bot.style.setProperty("--robot-tilt", `${tilt.toFixed(2)}deg`);

      const stillMoving =
        Math.abs(targetX - currentX) > 0.25 ||
        Math.abs(targetY - currentY) > 0.25 ||
        Math.abs(tilt) > 0.25;

      if (stillMoving && visible) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        prevX = targetX;
        visible = true;
        wrapper.dataset.visible = "true";
      }

      updateInteractiveState(e.target);
      scheduleTick();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      bot.dataset.pressed = "true";

      if (!reducedMotion) {
        clickStage.dataset.clicked = "false";
        void clickStage.offsetWidth;
        clickStage.dataset.clicked = "true";
      }
    };

    const onPointerUp = () => {
      bot.dataset.pressed = "false";
    };

    const onAnimationEnd = (e: AnimationEvent) => {
      if (e.animationName === "robotCursorClickHop") {
        clickStage.dataset.clicked = "false";
      }
    };

    const onMouseLeave = () => {
      visible = false;
      wrapper.dataset.visible = "false";
      bot.dataset.pressed = "false";
      clickStage.dataset.clicked = "false";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    clickStage.addEventListener("animationend", onAnimationEnd);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("blur", onMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      clickStage.removeEventListener("animationend", onAnimationEnd);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("blur", onMouseLeave);
    };
  }, []);

  const shellGradId = `${uid}-shell`;
  const torsoGradId = `${uid}-torso`;
  const visorGradId = `${uid}-visor`;
  const bulbGradId = `${uid}-bulb`;
  const scanlineId = `${uid}-scan`;

  return (
    <div
      ref={wrapperRef}
      data-visible="false"
      aria-hidden="true"
      className="robot-cursor-wrapper pointer-events-none fixed left-0 top-0 z-[9999] hidden opacity-0 transition-opacity duration-150 data-[visible=true]:opacity-100 [@media(pointer:fine)]:block"
    >
      <div
        ref={botRef}
        data-interactive="false"
        data-pressed="false"
        className="robot-cursor-body"
      >
        <div
          ref={clickStageRef}
          data-clicked="false"
          className="robot-cursor-click-stage relative"
        >
          {/* Expanding click shockwave ring */}
          <span
            aria-hidden="true"
            className="robot-cursor-click-ring pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#6CB8FA] opacity-0"
          />

          <svg
            width="64"
            height="72"
            viewBox="0 0 64 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="robot-cursor-svg relative z-10 block drop-shadow-[0_5px_10px_rgba(8,1,50,0.45)]"
          >
            <defs>
              <linearGradient id={shellGradId} x1="14" y1="8" x2="54" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F5FAFF" />
                <stop offset="52%" stopColor="#C2E2FF" />
                <stop offset="85%" stopColor="#69B7FA" />
                <stop offset="100%" stopColor="#3B8CEE" />
              </linearGradient>

              <linearGradient id={torsoGradId} x1="20" y1="42" x2="46" y2="66" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F7FBFF" />
                <stop offset="55%" stopColor="#C9E4FE" />
                <stop offset="100%" stopColor="#489AF2" />
              </linearGradient>

              <linearGradient id={visorGradId} x1="18" y1="18" x2="48" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#090D1A" />
                <stop offset="65%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1D2A4A" />
              </linearGradient>

              <radialGradient id={bulbGradId} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#B8DDFF" />
                <stop offset="100%" stopColor="#4696EC" />
              </radialGradient>

              <pattern
                id={scanlineId}
                width="4"
                height="2.2"
                patternUnits="userSpaceOnUse"
              >
                <rect width="4" height="1.35" fill="#9CE9FF" />
                <rect y="1.35" width="4" height="0.85" fill="#4BA8E8" fillOpacity="0.65" />
              </pattern>
            </defs>

            {/* Left, Center, Right 3D Antennas */}
            <g className="robot-cursor-beacon">
              <line x1="12.5" y1="19" x2="12.5" y2="9" stroke="#7FB8EE" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="12.5" cy="7.5" r="3.1" fill={`url(#${bulbGradId})`} stroke="#2B5B9A" strokeWidth="0.6" />

              <line x1="33" y1="11" x2="33" y2="5.5" stroke="#7FB8EE" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="33" cy="4.2" r="3.2" fill={`url(#${bulbGradId})`} stroke="#2B5B9A" strokeWidth="0.6" />

              <line x1="53.5" y1="19" x2="53.5" y2="9" stroke="#7FB8EE" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="53.5" cy="7.5" r="3.1" fill={`url(#${bulbGradId})`} stroke="#2B5B9A" strokeWidth="0.6" />
            </g>

            {/* Right Arm (relaxed on viewer's right) */}
            <g>
              <circle cx="46.5" cy="45.5" r="3" fill="#0B1326" />
              <path
                d="M46.5 46.5 L51.5 54.5 L49.5 60.5"
                stroke={`url(#${torsoGradId})`}
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="50.5" cy="53.5" r="1.4" fill="#0B1326" />
              <path
                d="M48.5 60.5 C48.2 63 50.8 64 52 62.2 C52.8 61 52 59.5 50.5 59.8 Z"
                fill="#D9EDFF"
                stroke="#0B1326"
                strokeWidth="0.9"
              />
            </g>

            {/* Waving Left Arm (viewer's left) */}
            <g className="robot-cursor-wave">
              <circle cx="19.5" cy="45.5" r="3" fill="#0B1326" />
              <path
                d="M18.5 46 L11.5 49 L8.5 41.5"
                stroke={`url(#${torsoGradId})`}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="11.5" cy="48.5" r="1.5" fill="#0B1326" />
              {/* Cute waving hand & fingers */}
              <circle cx="8" cy="40" r="2.6" fill="#EBF6FF" stroke="#1E3A5F" strokeWidth="0.7" />
              <line x1="6.4" y1="38.4" x2="5.4" y2="35.8" stroke="#0B1326" strokeWidth="1.35" strokeLinecap="round" />
              <line x1="8" y1="37.8" x2="7.8" y2="35" stroke="#0B1326" strokeWidth="1.35" strokeLinecap="round" />
              <line x1="9.7" y1="38.6" x2="10.8" y2="36.3" stroke="#0B1326" strokeWidth="1.35" strokeLinecap="round" />
            </g>

            {/* Neck socket */}
            <rect x="27" y="38.5" width="12" height="5" rx="2" fill="#0B1224" />

            {/* Tapered Torso */}
            <path
              d="M19.5 44 C19.5 42.2 21 41.5 33 41.5 C45 41.5 46.5 42.2 46.5 44 C46.5 53.5 41.2 64.5 33 64.5 C24.8 64.5 19.5 53.5 19.5 44 Z"
              fill={`url(#${torsoGradId})`}
              stroke="#24538F"
              strokeWidth="0.85"
            />
            {/* Subtle torso chest highlight */}
            <ellipse cx="28" cy="49" rx="5" ry="7" fill="#FFFFFF" fillOpacity="0.35" />

            {/* Lower black hover bands & hover tip */}
            <path
              d="M24.2 60.5 Q33 63.8 41.8 60.5 L40.5 63.2 Q33 66.2 25.5 63.2 Z"
              fill="#0B1224"
            />
            <path
              d="M26.2 63.6 Q33 67.8 39.8 63.6 Q33 69.2 26.2 63.6 Z"
              fill="#6CB8FA"
              stroke="#1E3A5F"
              strokeWidth="0.6"
            />

            {/* Side circular speaker ear-pods */}
            <ellipse cx="12.2" cy="27.5" rx="3.4" ry="5.5" fill={`url(#${shellGradId})`} stroke="#24538F" strokeWidth="0.7" />
            <ellipse cx="11.6" cy="27.5" rx="1.6" ry="3.2" fill="#0B1838" />

            <ellipse cx="53.8" cy="27.5" rx="3.8" ry="5.8" fill={`url(#${shellGradId})`} stroke="#24538F" strokeWidth="0.7" />
            <ellipse cx="54.2" cy="27.5" rx="1.8" ry="3.4" fill="#0B1838" />

            {/* Rounded 3D Head Shell */}
            <rect
              x="13"
              y="10.5"
              width="40"
              height="29.5"
              rx="14"
              fill={`url(#${shellGradId})`}
              stroke="#24538F"
              strokeWidth="0.9"
            />

            {/* Top-left glossy head highlight */}
            <path
              d="M19 15.5 C24 12 36 11.5 43 14.5"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />

            {/* Dark Glossy Visor Screen */}
            <rect
              x="16.2"
              y="16.2"
              width="33.6"
              height="20.5"
              rx="8.5"
              fill={`url(#${visorGradId})`}
              stroke="#E2F1FF"
              strokeWidth="1.2"
            />

            {/* Soft visor reflection tint */}
            <ellipse
              cx="33"
              cy="24.5"
              rx="11"
              ry="6"
              fill="#93C5FD"
              fillOpacity="0.1"
            />

            {/* Glowing Scanline Cyan Oval Eyes */}
            <ellipse
              cx="26.2"
              cy="24.8"
              rx="4"
              ry="3.6"
              fill={`url(#${scanlineId})`}
              className="robot-cursor-eye"
            />
            <ellipse
              cx="39.8"
              cy="24.8"
              rx="4"
              ry="3.6"
              fill={`url(#${scanlineId})`}
              className="robot-cursor-eye"
            />

            {/* Happy Scanline Crescent Smile */}
            <path
              d="M28.4 30.2 Q33 30.2 37.6 30.2 C37 33.4 35 34.4 33 34.4 C31 34.4 29 33.4 28.4 30.2 Z"
              fill={`url(#${scanlineId})`}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
