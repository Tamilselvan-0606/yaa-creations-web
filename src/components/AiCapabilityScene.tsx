"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "./useScrollProgress";

/*
 * Small animated illustrations for the home AI section, one per capability.
 * Each scene is remounted (via `key`) when the active capability changes, so
 * its entrance animations replay. Animations are CSS classes (ai-*) declared
 * in globals.css, which are switched off under prefers-reduced-motion.
 */

const AMBER = "#FF8E01";
const PINK = "#f5447e";
const IVORY = "#F5F1E8";

function delay(seconds: number): CSSProperties {
  return { animationDelay: `${seconds}s` };
}

function Label({
  x,
  y,
  children,
  anchor = "middle",
  size = 9,
  fill = IVORY,
  opacity = 0.55,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fill={fill}
      fillOpacity={opacity}
      className="font-sans"
      style={{ letterSpacing: "0.04em" }}
    >
      {children}
    </text>
  );
}

/* 01 Generative AI: a prompt, a short "thinking" pause, then a real draft typed out */
const GEN_LINES = [
  "Subject: Meet the all-new Yaa app",
  "Hi Priya,",
  "Our new app is live. Book services, track",
  "orders and get instant updates in one place.",
  "Download it today and tell us what you think!",
  "Warm regards, The Yaa Team",
];
const GEN_TOTAL = GEN_LINES.reduce((n, l) => n + l.length, 0);
const GEN_THINK_TICKS = 24; // ~0.7s of "Generating..." before typing starts
const GEN_TICK_MS = 28;
/** How long the generative scene needs to finish, used by the section timer. */
export const GENERATIVE_SCENE_MS = (GEN_THINK_TICKS + GEN_TOTAL) * GEN_TICK_MS + 1600;

/** Splits the first `typed` characters across the draft lines; cursorLine is the line being typed. */
function sliceTyped(typed: number) {
  const shown: string[] = [];
  let remaining = typed;
  let cursorLine = 0;
  for (let i = 0; i < GEN_LINES.length; i++) {
    const line = GEN_LINES[i];
    const take = Math.min(line.length, Math.max(0, remaining));
    if (take > 0) cursorLine = i;
    shown.push(line.slice(0, take));
    remaining -= line.length;
  }
  return { shown, cursorLine };
}

function GenerativeScene() {
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setTick((t) => {
        if (t >= GEN_THINK_TICKS + GEN_TOTAL) {
          window.clearInterval(id);
          return t;
        }
        return t + 1;
      });
    }, GEN_TICK_MS);
    return () => window.clearInterval(id);
  }, [reduced]);

  const typed = reduced ? GEN_TOTAL : Math.max(0, tick - GEN_THINK_TICKS);
  const thinking = !reduced && tick < GEN_THINK_TICKS;
  const done = typed >= GEN_TOTAL;

  const { shown, cursorLine } = sliceTyped(typed);

  return (
    <>
      <g className="ai-pop">
        <rect x="20" y="12" width="320" height="34" rx="4" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.14" />
        <path d="M36 23 l2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2 -5 -5 -2.2 5 -2.2z" fill={AMBER} className="ai-twinkle" />
        <Label x={52} y={33} anchor="start" size={10.5} opacity={0.85}>
          Write a launch email for our new app
        </Label>
      </g>
      <rect x="20" y="56" width="320" height="152" rx="4" fill="white" fillOpacity="0.03" stroke="white" strokeOpacity="0.1" />

      {thinking && (
        <g>
          <Label x={34} y={80} anchor="start" size={10} fill={AMBER} opacity={0.9}>
            Generating
          </Label>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={92 + i * 7} cy="77" r="2" fill={AMBER} className="ai-dot" style={delay(i * 0.18)} />
          ))}
        </g>
      )}

      {shown.map((text, i) => (
        <text
          key={i}
          x="34"
          y={78 + i * 20 + (i >= 2 ? 4 : 0) + (i === 5 ? 4 : 0)}
          fontSize={i === 0 ? 11 : 10}
          fontWeight={i === 0 ? 700 : 400}
          fill={i === 0 ? AMBER : IVORY}
          fillOpacity={i === 0 ? 1 : 0.85}
          className="font-sans"
        >
          {text}
          {i === cursorLine && !done && <tspan fill={AMBER}>▍</tspan>}
        </text>
      ))}

      {done && (
        <g className="ai-pop">
          <rect x="250" y="182" width="82" height="18" rx="9" fill="#22c55e" fillOpacity="0.15" stroke="#4ade80" strokeOpacity="0.6" />
          <Label x={291} y={194.5} size={8.5} fill="#4ade80" opacity={1}>
            ✓ Draft ready
          </Label>
        </g>
      )}
    </>
  );
}

/* 02 Chatbots: a short support conversation with a typing indicator */
function ChatScene() {
  return (
    <>
      <g className="ai-pop" style={delay(0.1)}>
        <rect x="168" y="14" width="172" height="30" rx="12" fill={AMBER} />
        <Label x={254} y={33} size={10} fill="#080132" opacity={1}>
          Where is my order #2041?
        </Label>
      </g>
      <g className="ai-pop" style={delay(0.8)}>
        <circle cx="32" cy="80" r="12" fill="url(#ai-grad)" />
        <Label x={32} y={84} size={9} fill="#080132" opacity={1}>
          AI
        </Label>
        <rect x="52" y="58" width="206" height="46" rx="12" fill="white" fillOpacity="0.08" stroke="white" strokeOpacity="0.12" />
        <Label x={66} y={77} anchor="start" size={10} opacity={0.85}>
          It shipped today and arrives
        </Label>
        <Label x={66} y={93} anchor="start" size={10} opacity={0.85}>
          on Thursday. Want tracking?
        </Label>
      </g>
      <g className="ai-pop" style={delay(1.5)}>
        <rect x="246" y="118" width="94" height="30" rx="12" fill={AMBER} />
        <Label x={293} y={137} size={10} fill="#080132" opacity={1}>
          Yes, please
        </Label>
      </g>
      <g className="ai-pop" style={delay(2.1)}>
        <circle cx="32" cy="180" r="12" fill="url(#ai-grad)" />
        <Label x={32} y={184} size={9} fill="#080132" opacity={1}>
          AI
        </Label>
        <rect x="52" y="164" width="62" height="32" rx="12" fill="white" fillOpacity="0.08" stroke="white" strokeOpacity="0.12" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={70 + i * 13} cy="180" r="3.2" fill={IVORY} className="ai-dot" style={delay(i * 0.18)} />
        ))}
      </g>
    </>
  );
}

/* 03 RAG: documents feed a retriever, which produces a cited answer */
function RagScene() {
  const docs = [24, 84, 144];
  return (
    <>
      {docs.map((y, i) => (
        <g key={y} className="ai-pop" style={delay(i * 0.15)}>
          <rect x="22" y={y} width="44" height="54" rx="3" fill="white" fillOpacity="0.07" stroke="white" strokeOpacity="0.2" />
          {[0, 1, 2, 3].map((l) => (
            <rect key={l} x="30" y={y + 12 + l * 9} width={l === 3 ? 16 : 28} height="3" rx="1.5" fill="white" fillOpacity="0.3" />
          ))}
          <path d={`M66 ${y + 27} Q 120 ${y + 27} 154 110`} fill="none" stroke={AMBER} strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="4 5" className="about-beam-flow" />
        </g>
      ))}
      <g className="ai-pop" style={delay(0.5)}>
        <circle cx="180" cy="110" r="34" fill={AMBER} fillOpacity="0.15" className="ai-ripple" />
        <circle cx="180" cy="110" r="26" fill="#080132" stroke={AMBER} strokeWidth="1.5" />
        <circle cx="176" cy="106" r="8" fill="none" stroke={IVORY} strokeWidth="2" />
        <path d="M182 112 l7 7" stroke={IVORY} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <path d="M206 110 L 246 110" stroke={PINK} strokeWidth="1.5" strokeDasharray="4 5" className="about-beam-flow" />
      <g className="ai-pop" style={delay(1)}>
        <rect x="248" y="56" width="94" height="108" rx="4" fill="white" fillOpacity="0.08" stroke={PINK} strokeOpacity="0.5" />
        {[0, 1, 2, 3].map((l) => (
          <rect key={l} x="258" y={72 + l * 12} width={l === 3 ? 40 : 72} height="4" rx="2" fill="white" fillOpacity="0.35" className="ai-type" style={delay(1.2 + l * 0.2)} />
        ))}
        {["1", "2"].map((n, i) => (
          <g key={n} className="ai-pop" style={delay(2 + i * 0.25)}>
            <rect x={258 + i * 30} y="132" width="24" height="18" rx="3" fill={AMBER} fillOpacity="0.2" stroke={AMBER} strokeOpacity="0.7" />
            <Label x={270 + i * 30} y={144} size={9} fill={AMBER} opacity={1}>
              [{n}]
            </Label>
          </g>
        ))}
      </g>
      <Label x={44} y={212}>Your docs</Label>
      <Label x={180} y={212}>Retrieve</Label>
      <Label x={295} y={212}>Cited answer</Label>
    </>
  );
}

/* 04 Document processing: an invoice is scanned and fields are extracted */
function DocumentScene() {
  const fields = [
    { label: "Vendor", value: "Acme Supplies" },
    { label: "Invoice no.", value: "INV-0042" },
    { label: "Total", value: "48,250.00" },
  ];
  return (
    <>
      <rect x="22" y="12" width="128" height="196" rx="4" fill={IVORY} fillOpacity="0.92" />
      <Label x={36} y={34} anchor="start" size={10} fill="#080132" opacity={1}>
        INVOICE
      </Label>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((l) => (
        <rect key={l} x="36" y={50 + l * 17} width={l % 3 === 0 ? 70 : 96} height="5" rx="2.5" fill="#080132" fillOpacity="0.2" />
      ))}
      {[50, 101, 169].map((y, i) => (
        <rect key={y} x="32" y={y - 4} width="106" height="13" rx="2" fill={AMBER} fillOpacity="0.28" stroke={AMBER} strokeOpacity="0.8" className="ai-pop" style={delay(0.6 + i * 0.5)} />
      ))}
      <g className="ai-scan">
        <rect x="22" y="12" width="128" height="3" fill={AMBER} />
        <rect x="22" y="15" width="128" height="16" fill="url(#ai-scan-fade)" />
      </g>
      {fields.map((f, i) => (
        <g key={f.label} className="ai-pop" style={delay(0.8 + i * 0.5)}>
          <path d={`M150 ${[52, 103, 171][i]} C 166 ${[52, 103, 171][i]} 166 ${44 + i * 56} 180 ${44 + i * 56}`} fill="none" stroke={AMBER} strokeOpacity="0.5" strokeDasharray="3 4" />
          <rect x="180" y={24 + i * 56} width="160" height="40" rx="4" fill="white" fillOpacity="0.07" stroke="white" strokeOpacity="0.15" />
          <Label x={192} y={39 + i * 56} anchor="start" size={8.5}>
            {f.label.toUpperCase()}
          </Label>
          <Label x={192} y={55 + i * 56} anchor="start" size={11} opacity={0.95}>
            {f.value}
          </Label>
          <circle cx="324" cy={44 + i * 56} r="7" fill="#22c55e" fillOpacity="0.2" />
          <path d={`M320.5 ${44 + i * 56} l2.5 2.5 4.5 -5`} fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </>
  );
}

/* 05 Predictive analytics: history bars, a trend line and a forecast band */
function PredictiveScene() {
  const bars = [62, 80, 72, 98, 90, 116];
  const points = bars.map((h, i) => [46 + i * 38, 188 - h - 10] as const);
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const [lx, ly] = points[points.length - 1];
  return (
    <>
      {[60, 100, 140, 180].map((y) => (
        <line key={y} x1="24" x2="340" y1={y} y2={y} stroke="white" strokeOpacity="0.07" />
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={34 + i * 38} y={188 - h} width="24" height={h} rx="2" fill="white" fillOpacity="0.12" className="ai-grow" style={delay(i * 0.1)} />
      ))}
      <path d={`M${lx} ${ly} L 300 ${ly - 52} L 334 ${ly - 70} L 334 ${ly - 30} L 300 ${ly - 22} Z`} fill={AMBER} fillOpacity="0.14" className="ai-pop" style={delay(1.5)} />
      <path d={line} fill="none" stroke={IVORY} strokeOpacity="0.85" strokeWidth="2" strokeLinejoin="round" pathLength={1} className="ai-draw" style={delay(0.5)} />
      <path d={`M${lx} ${ly} L 300 ${ly - 37} L 334 ${ly - 50}`} fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="5 4" className="ai-pop" style={delay(1.6)} />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#080132" stroke={IVORY} strokeWidth="1.5" className="ai-pop" style={delay(0.5 + i * 0.15)} />
      ))}
      <circle cx="334" cy={ly - 50} r="5" fill={AMBER} className="ai-pop" style={delay(1.9)} />
      <circle cx="334" cy={ly - 50} r="10" fill={AMBER} fillOpacity="0.3" className="ai-ripple" />
      <g className="ai-pop" style={delay(2)}>
        <rect x="250" y="16" width="90" height="24" rx="12" fill={AMBER} fillOpacity="0.16" stroke={AMBER} strokeOpacity="0.7" />
        <Label x={295} y={31} size={9.5} fill={AMBER} opacity={1}>
          Forecast
        </Label>
      </g>
      <line x1="24" x2="340" y1="188" y2="188" stroke="white" strokeOpacity="0.25" />
      <Label x={24} y={206} anchor="start">History</Label>
      <Label x={340} y={206} anchor="end" fill={AMBER} opacity={0.9}>Next quarter</Label>
    </>
  );
}

/* 06 Workflow automation: a request moves through each step on its own */
function WorkflowScene() {
  const steps = ["Request", "Approve", "Notify", "Done"];
  return (
    <>
      <line x1="50" x2="320" y1="96" y2="96" stroke="white" strokeOpacity="0.15" strokeWidth="2" />
      <line x1="50" x2="320" y1="96" y2="96" stroke={AMBER} strokeWidth="2" strokeDasharray="4 6" className="about-beam-flow" />
      <g className="ai-travel">
        <circle cx="50" cy="96" r="9" fill={AMBER} fillOpacity="0.3" />
        <circle cx="50" cy="96" r="4.5" fill={AMBER} />
      </g>
      {steps.map((s, i) => {
        const cx = 50 + i * 90;
        return (
          <g key={s} className="ai-pop" style={delay(i * 0.25)}>
            <circle cx={cx} cy="96" r="22" fill="#080132" stroke={i === 3 ? "#4ade80" : "white"} strokeOpacity={i === 3 ? 0.9 : 0.3} strokeWidth="1.5" />
            <circle cx={cx} cy="96" r="22" fill="none" stroke={AMBER} strokeWidth="2" pathLength={1} strokeDasharray="1" className="ai-ring" style={delay(0.6 + i * 0.75)} />
            <Label x={cx} y={100} size={11} opacity={0.9}>
              {String(i + 1).padStart(2, "0")}
            </Label>
            <Label x={cx} y={136}>{s}</Label>
          </g>
        );
      })}
      <g className="ai-pop" style={delay(1.2)}>
        <rect x="24" y="160" width="312" height="40" rx="4" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.1" />
        <Label x={38} y={184} anchor="start" size={9.5} opacity={0.7}>
          Audit trail
        </Label>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={110 + i * 56} y="176" width="46" height="8" rx="4" fill={i === 3 ? "#4ade80" : AMBER} fillOpacity={i === 3 ? 0.6 : 0.45} className="ai-type" style={delay(1 + i * 0.75)} />
        ))}
      </g>
    </>
  );
}

/* 07 Machine learning: signals flowing through a small neural network */
function NeuralScene() {
  const layers = [
    { x: 56, ys: [50, 90, 130, 170] },
    { x: 160, ys: [36, 73, 110, 147, 184] },
    { x: 264, ys: [70, 110, 150] },
  ];
  const edges: { x1: number; y1: number; x2: number; y2: number; hot: boolean }[] = [];
  layers.slice(0, -1).forEach((layer, li) => {
    const next = layers[li + 1];
    layer.ys.forEach((y1, a) =>
      next.ys.forEach((y2, b) =>
        edges.push({ x1: layer.x, y1, x2: next.x, y2, hot: (a + b + li) % 3 === 0 }),
      ),
    );
  });
  const outputs = [0.86, 0.42, 0.18];
  return (
    <>
      {edges.map((e, i) => (
        <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={e.hot ? AMBER : "white"} strokeOpacity={e.hot ? 0.6 : 0.1} strokeWidth={e.hot ? 1.3 : 1} strokeDasharray={e.hot ? "3 5" : undefined} className={e.hot ? "about-beam-flow" : undefined} />
      ))}
      {layers.map((layer, li) =>
        layer.ys.map((y, ni) => (
          <g key={`${li}-${ni}`}>
            <circle cx={layer.x} cy={y} r="9" fill="#080132" stroke={li === 2 ? PINK : IVORY} strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx={layer.x} cy={y} r="4.5" fill={li === 2 ? PINK : AMBER} className="ai-dot" style={delay(li * 0.45 + ni * 0.12)} />
          </g>
        )),
      )}
      {outputs.map((v, i) => (
        <g key={i} className="ai-pop" style={delay(0.8 + i * 0.2)}>
          <rect x="282" y={layers[2].ys[i] - 4} width="56" height="8" rx="4" fill="white" fillOpacity="0.1" />
          <rect x="282" y={layers[2].ys[i] - 4} width={56 * v} height="8" rx="4" fill={i === 0 ? "url(#ai-grad)" : "white"} fillOpacity={i === 0 ? 1 : 0.3} className="ai-type" style={delay(1 + i * 0.2)} />
        </g>
      ))}
      <Label x={56} y={208}>Input</Label>
      <Label x={160} y={208}>Hidden layers</Label>
      <Label x={300} y={208}>Prediction</Label>
    </>
  );
}

/* 08 Integration: an AI hub wired into the systems a business already runs */
function IntegrationScene() {
  const systems = [
    { name: "ERP", x: 60, y: 48 },
    { name: "CRM", x: 300, y: 48 },
    { name: "HRMS", x: 60, y: 172 },
    { name: "Apps", x: 300, y: 172 },
    { name: "Data", x: 180, y: 26 },
    { name: "APIs", x: 180, y: 196 },
  ];
  return (
    <>
      {systems.map((s, i) => (
        <path key={`l-${s.name}`} d={`M180 110 L ${s.x} ${s.y}`} stroke={i % 2 ? PINK : AMBER} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 5" className="about-beam-flow" />
      ))}
      {systems.map((s, i) => (
        <g key={s.name} className="ai-pop" style={delay(0.2 + i * 0.15)}>
          <rect x={s.x - 30} y={s.y - 14} width="60" height="28" rx="4" fill="#080132" stroke="white" strokeOpacity="0.25" />
          <circle cx={s.x - 18} cy={s.y} r="3" fill={i % 2 ? PINK : AMBER} className="ai-dot" style={delay(i * 0.3)} />
          <Label x={s.x + 5} y={s.y + 3.5} size={10} opacity={0.9}>
            {s.name}
          </Label>
        </g>
      ))}
      <circle cx="180" cy="110" r="40" fill={AMBER} fillOpacity="0.18" className="ai-ripple" />
      <circle cx="180" cy="110" r="40" fill={PINK} fillOpacity="0.14" className="ai-ripple" style={delay(1.1)} />
      <circle cx="180" cy="110" r="30" fill="url(#ai-grad)" />
      <circle cx="180" cy="110" r="26" fill="#080132" />
      <text x="180" y="118" textAnchor="middle" fontSize="22" fontWeight="700" fill={IVORY} className="font-display">
        AI
      </text>
    </>
  );
}

const SCENES = [
  GenerativeScene,
  ChatScene,
  RagScene,
  DocumentScene,
  PredictiveScene,
  WorkflowScene,
  NeuralScene,
  IntegrationScene,
];

export function AiCapabilityScene({ index }: { index: number }) {
  const Scene = SCENES[index] ?? SCENES[0];
  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className="ai-scene block h-auto w-full select-none">
      <defs>
        <linearGradient id="ai-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={AMBER} />
          <stop offset="1" stopColor={PINK} />
        </linearGradient>
        <linearGradient id="ai-scan-fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={AMBER} stopOpacity="0.35" />
          <stop offset="1" stopColor={AMBER} stopOpacity="0" />
        </linearGradient>
      </defs>
      <Scene />
    </svg>
  );
}
