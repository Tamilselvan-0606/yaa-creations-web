import Link from "next/link";

interface NetworkNode {
  id: string;
  x: number;
  y: number;
  r: number;
  icon: "network" | "cable" | "monitor";
  delay: string;
}

const CENTER = { x: 260, y: 195 };

const NETWORK_NODES: NetworkNode[] = [
  // Inner cardinal nodes
  { id: "north", x: 260, y: 65, r: 28, icon: "network", delay: "0s" },
  { id: "east", x: 376, y: 195, r: 28, icon: "monitor", delay: "0.4s" },
  { id: "south", x: 260, y: 325, r: 28, icon: "monitor", delay: "0.8s" },
  { id: "west", x: 144, y: 195, r: 28, icon: "network", delay: "1.2s" },

  // Inner diagonal nodes
  { id: "nw", x: 175, y: 112, r: 27, icon: "cable", delay: "0.2s" },
  { id: "ne", x: 345, y: 112, r: 27, icon: "cable", delay: "0.6s" },
  { id: "se", x: 345, y: 278, r: 27, icon: "cable", delay: "1.0s" },
  { id: "sw", x: 175, y: 278, r: 27, icon: "cable", delay: "1.4s" },

  // Outer left nodes
  { id: "outer-nw", x: 80, y: 112, r: 21, icon: "network", delay: "0.3s" },
  { id: "outer-w", x: 52, y: 195, r: 21, icon: "network", delay: "0.7s" },
  { id: "outer-sw", x: 80, y: 278, r: 21, icon: "network", delay: "1.1s" },

  // Outer right nodes
  { id: "outer-ne", x: 440, y: 112, r: 21, icon: "monitor", delay: "0.5s" },
  { id: "outer-e", x: 468, y: 195, r: 21, icon: "monitor", delay: "0.9s" },
  { id: "outer-se", x: 440, y: 278, r: 21, icon: "monitor", delay: "1.3s" },
];

const SPOKE_CONNECTIONS: Array<[number, number, number, number]> = [
  // Center to cardinal & diagonal ring
  [CENTER.x, CENTER.y, 260, 65],
  [CENTER.x, CENTER.y, 376, 195],
  [CENTER.x, CENTER.y, 260, 325],
  [CENTER.x, CENTER.y, 144, 195],
  [CENTER.x, CENTER.y, 175, 112],
  [CENTER.x, CENTER.y, 345, 112],
  [CENTER.x, CENTER.y, 345, 278],
  [CENTER.x, CENTER.y, 175, 278],
  // Left extensions
  [175, 112, 80, 112],
  [144, 195, 52, 195],
  [175, 278, 80, 278],
  // Right extensions
  [345, 112, 440, 112],
  [376, 195, 468, 195],
  [345, 278, 440, 278],
];

function NodeGlyph({
  icon,
  x,
  y,
  scale,
}: {
  icon: NetworkNode["icon"];
  x: number;
  y: number;
  scale: number;
}) {
  if (icon === "network") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="#ffe4ee" stroke="#ffe4ee">
        <line x1="0" y1="-6.5" x2="-6" y2="5" strokeWidth="1.5" />
        <line x1="0" y1="-6.5" x2="6" y2="5" strokeWidth="1.5" />
        <line x1="-6" y1="5" x2="6" y2="5" strokeWidth="1.5" />
        <circle cx="0" cy="-6.5" r="2.7" stroke="none" />
        <circle cx="-6" cy="5" r="2.7" stroke="none" />
        <circle cx="6" cy="5" r="2.7" stroke="none" />
      </g>
    );
  }

  if (icon === "cable") {
    return (
      <g
        transform={`translate(${x}, ${y}) scale(${scale})`}
        fill="none"
        stroke="#ffe4ee"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M-5.5 -4.5 V4 C-5.5 7.5 0 7.5 0 3.5 V-3.5 C0 -7.5 5.5 -7.5 5.5 -4 V4.5" />
        <rect x="-7.5" y="-7.5" width="4" height="4" rx="0.8" fill="#ffe4ee" stroke="none" />
        <rect x="3.5" y="3.5" width="4" height="4" rx="0.8" fill="#ffe4ee" stroke="none" />
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="#ffe4ee">
      <rect x="-8.5" y="-6.5" width="17" height="11.5" rx="1.6" />
      <rect x="-2" y="5" width="4" height="2.4" />
      <rect x="-5" y="7.2" width="10" height="1.5" rx="0.7" />
    </g>
  );
}

export function TransformationSection() {
  return (
    <section
      aria-labelledby="transformation-heading"
      className="relative isolate w-full overflow-hidden bg-[#080132] py-20 sm:py-28 lg:py-32"
    >
      {/* Ambient magenta & orange radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[460px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.28)_0%,rgba(245,68,126,0.1)_48%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-1/2 h-[480px] w-[580px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,rgba(245,68,126,0.1)_52%,transparent_74%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Left column: Two-tone headline, subtitle, and two pill CTAs */}
        <div className="lg:col-span-6">
          <h2
            id="transformation-heading"
            className="text-3xl leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.5rem]"
          >
            <span className="font-bold text-white">Ready to Build </span>
            <span className="font-semibold text-slate-300/85">
              Your{" "}
              <br className="hidden sm:inline" />
              <span className="sm:whitespace-nowrap">Next Software Product?</span>
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300/75 sm:text-base">
            Let&apos;s discuss how Yaa Creations can engineer scalable web,
            mobile, and cloud software for your business.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#FF8E01]/55 bg-[#0e0345]/90 px-7 font-display text-sm font-bold tracking-normal text-white transition-all duration-300 hover:border-[#FF8E01] hover:bg-[#FF8E01]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              Start a project
            </Link>

            <Link
              href="/services"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#FF8E01] px-7 font-display text-sm font-bold tracking-normal text-[#080132] shadow-lg shadow-[#FF8E01]/25 transition-all duration-300 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              Explore our services
            </Link>
          </div>
        </div>

        {/* Right column: Hub-and-spoke isometric cube network diagram */}
        <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
          <div className="w-full max-w-[540px]">
            <svg
              viewBox="0 0 520 390"
              role="img"
              aria-label="Software architecture hub connecting backend services, API pipelines, and client applications"
              className="h-auto w-full overflow-visible"
            >
              <defs>
                <radialGradient id="hubFill" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stopColor="rgba(245, 68, 126, 0.34)" />
                  <stop offset="100%" stopColor="rgba(16, 4, 72, 0.94)" />
                </radialGradient>
                <radialGradient id="nodeFill" cx="35%" cy="30%" r="75%">
                  <stop offset="0%" stopColor="rgba(245, 68, 126, 0.24)" />
                  <stop offset="100%" stopColor="rgba(12, 3, 62, 0.9)" />
                </radialGradient>
              </defs>

              {/* Base spoke lines + subtle animated signal flow */}
              {SPOKE_CONNECTIONS.map(([x1, y1, x2, y2], idx) => (
                <g key={`spoke-${idx}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(245, 68, 126, 0.26)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(255, 142, 1, 0.72)"
                    strokeWidth="1.5"
                    strokeDasharray="6 24"
                    className="network-signal-flow"
                    style={{ animationDelay: `${(idx % 5) * 0.35}s` }}
                  />
                </g>
              ))}

              {/* Peripheral circular nodes */}
              {NETWORK_NODES.map((node) => {
                const iconScale = node.r >= 27 ? 1 : 0.78;
                return (
                  <g
                    key={node.id}
                    className="network-node-pulse"
                    style={{ animationDelay: node.delay }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r}
                      fill="url(#nodeFill)"
                      stroke="rgba(245, 68, 126, 0.48)"
                      strokeWidth="1.2"
                    />
                    <NodeGlyph
                      icon={node.icon}
                      x={node.x}
                      y={node.y}
                      scale={iconScale}
                    />
                  </g>
                );
              })}

              {/* Center rounded-square hub with 3D isometric cube */}
              <g className="network-hub-glow">
                <rect
                  x={CENTER.x - 48}
                  y={CENTER.y - 48}
                  width="96"
                  height="96"
                  rx="24"
                  fill="url(#hubFill)"
                  stroke="rgba(255, 142, 1, 0.55)"
                  strokeWidth="1.5"
                />
                {/* Top face */}
                <polygon
                  points={`${CENTER.x},${CENTER.y - 26} ${CENTER.x + 23},${CENTER.y - 13} ${CENTER.x},${CENTER.y} ${CENTER.x - 23},${CENTER.y - 13}`}
                  fill="#ffffff"
                />
                {/* Left face */}
                <polygon
                  points={`${CENTER.x - 23},${CENTER.y - 13} ${CENTER.x},${CENTER.y} ${CENTER.x},${CENTER.y + 26} ${CENTER.x - 23},${CENTER.y + 13}`}
                  fill="#f5447e"
                />
                {/* Right face */}
                <polygon
                  points={`${CENTER.x + 23},${CENTER.y - 13} ${CENTER.x},${CENTER.y} ${CENTER.x},${CENTER.y + 26} ${CENTER.x + 23},${CENTER.y + 13}`}
                  fill="#FF8E01"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
