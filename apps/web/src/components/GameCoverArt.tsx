"use client";

/**
 * Rich layered SVG key-art covers, CrazyGames-thumbnail style:
 * saturated environment (rays / city / hills / grid / room) + a big clay
 * subject cluster filling the frame + chunky title typography on the art
 * + a small ribbon sticker. Pure SVG, no external images, no emojis.
 * Gradient ids are unique per rendered instance (slug + useId).
 */
import { useId, type ReactElement } from "react";
import type { Game } from "@/lib/games";

type EnvKind = "rays" | "city" | "hills" | "grid" | "room" | "sky" | "dark" | "paper" | "hall" | "table" | "candy" | "lab" | "arcade";

interface CoverConfig {
  lines: string[];
  sky: [string, string, string];
  ground: string;
  env: EnvKind;
  titleColors: [string, string];
  titlePos: "top" | "bottom";
  ribbon: string;
  ribbonBg: string;
  ribbonFg: string;
}

const CONFIG: Record<string, CoverConfig> = {
  "triple-tile": { lines: ["TRIPLE", "TILE"], sky: ["#7C3AED", "#A21CAF", "#4C1D95"], ground: "#3B1178", env: "rays", titleColors: ["#FFFFFF", "#FDE047"], titlePos: "top", ribbon: "MATCH 3!", ribbonBg: "#FACC15", ribbonFg: "#713F12" },
  "parking-jam": { lines: ["PARKING", "JAM"], sky: ["#38BDF8", "#2563EB", "#1E3A8A"], ground: "#334155", env: "city", titleColors: ["#FFFFFF", "#FDE047"], titlePos: "top", ribbon: "PARK IT!", ribbonBg: "#EF4444", ribbonFg: "#FFFFFF" },
  "wool-connect": { lines: ["WOOL", "CONNECT"], sky: ["#F9A8D4", "#EC4899", "#86198F"], ground: "#701A75", env: "room", titleColors: ["#FFFFFF", "#FEF08A"], titlePos: "top", ribbon: "UNRAVEL!", ribbonBg: "#22D3EE", ribbonFg: "#083344" },
  "sweet-pop": { lines: ["SWEET", "POP"], sky: ["#F472B6", "#E11D63", "#831843"], ground: "#9D174D", env: "candy", titleColors: ["#FFFFFF", "#FDE047"], titlePos: "top", ribbon: "MATCH 3!", ribbonBg: "#A3E635", ribbonFg: "#365314" },
  "bubble-shooter": { lines: ["BUBBLE", "SHOOTER"], sky: ["#0EA5E9", "#2563EB", "#172554"], ground: "#1E3A8A", env: "dark", titleColors: ["#FFFFFF", "#67E8F9"], titlePos: "top", ribbon: "AIM & POP!", ribbonBg: "#FACC15", ribbonFg: "#713F12" },
  "water-color-sort": { lines: ["WATER COLOR", "SORT"], sky: ["#2DD4BF", "#0891B2", "#164E63"], ground: "#155E75", env: "lab", titleColors: ["#FFFFFF", "#A5F3FC"], titlePos: "top", ribbon: "SORT IT!", ribbonBg: "#FB7185", ribbonFg: "#FFFFFF" },
  "neon-snake": { lines: ["NEON", "SNAKE"], sky: ["#052E16", "#065F46", "#02120A"], ground: "#022C22", env: "grid", titleColors: ["#A3E635", "#FFFFFF"], titlePos: "top", ribbon: "EAT & GROW!", ribbonBg: "#FACC15", ribbonFg: "#713F12" },
  "memory-match": { lines: ["MEMORY", "MATCH"], sky: ["#8B5CF6", "#6D28D9", "#2E1065"], ground: "#14532D", env: "table", titleColors: ["#FFFFFF", "#FDE047"], titlePos: "top", ribbon: "FIND PAIRS!", ribbonBg: "#38BDF8", ribbonFg: "#082F49" },
  "bubble-pop": { lines: ["BUBBLE", "POP"], sky: ["#7DD3FC", "#38BDF8", "#0369A1"], ground: "#0284C7", env: "sky", titleColors: ["#FFFFFF", "#FEF08A"], titlePos: "top", ribbon: "POP! POP!", ribbonBg: "#EC4899", ribbonFg: "#FFFFFF" },
  "reaction-tap": { lines: ["REACTION", "TAP"], sky: ["#F59E0B", "#EA580C", "#7C2D12"], ground: "#9A3412", env: "rays", titleColors: ["#FFFFFF", "#FEF08A"], titlePos: "top", ribbon: "TAP FAST!", ribbonBg: "#EF4444", ribbonFg: "#FFFFFF" },
  "brick-breaker": { lines: ["BRICK", "BREAKER"], sky: ["#312E81", "#7C3AED", "#1E1B4B"], ground: "#1E1B4B", env: "arcade", titleColors: ["#FFFFFF", "#F9A8D4"], titlePos: "top", ribbon: "SMASH 'EM!", ribbonBg: "#FACC15", ribbonFg: "#713F12" },
  "sky-hop": { lines: ["SKY", "HOP"], sky: ["#7DD3FC", "#0EA5E9", "#075985"], ground: "#65A30D", env: "sky", titleColors: ["#FFFFFF", "#FEF08A"], titlePos: "top", ribbon: "HOP HIGH!", ribbonBg: "#F97316", ribbonFg: "#FFFFFF" },
  "block-blast": { lines: ["BLOCK", "BLAST"], sky: ["#2563EB", "#7C3AED", "#1E1B4B"], ground: "#312E81", env: "dark", titleColors: ["#FFFFFF", "#FDE047"], titlePos: "top", ribbon: "BLAST!", ribbonBg: "#EF4444", ribbonFg: "#FFFFFF" },
  "fruit-merge": { lines: ["FRUIT", "MERGE"], sky: ["#FDBA74", "#F97316", "#9A3412"], ground: "#7C2D12", env: "hills", titleColors: ["#FFFFFF", "#FEF08A"], titlePos: "top", ribbon: "MERGE 'EM!", ribbonBg: "#22C55E", ribbonFg: "#FFFFFF" },
  "sudoku-daily": { lines: ["SUDOKU", "DAILY"], sky: ["#5EEAD4", "#0D9488", "#134E4A"], ground: "#115E59", env: "paper", titleColors: ["#FFFFFF", "#FEF08A"], titlePos: "top", ribbon: "BRAIN POWER!", ribbonBg: "#F59E0B", ribbonFg: "#451A03" },
  "chess-master": { lines: ["CHESS", "MASTER"], sky: ["#475569", "#1E293B", "#020617"], ground: "#0F172A", env: "hall", titleColors: ["#FFFFFF", "#FCD34D"], titlePos: "top", ribbon: "CHECKMATE!", ribbonBg: "#F59E0B", ribbonFg: "#451A03" },
  "ludo-kingdom": { lines: ["LUDO", "KINGDOM"], sky: ["#A855F7", "#7C3AED", "#3B0764"], ground: "#4C1D95", env: "rays", titleColors: ["#FFFFFF", "#FDE047"], titlePos: "top", ribbon: "ROLL & RACE!", ribbonBg: "#EF4444", ribbonFg: "#FFFFFF" },
  "city-parking-3d": { lines: ["CITY PARKING", "3D"], sky: ["#38BDF8", "#0284C7", "#0C4A6E"], ground: "#334155", env: "city", titleColors: ["#FFFFFF", "#FDE047"], titlePos: "top", ribbon: "PARK PERFECT!", ribbonBg: "#22C55E", ribbonFg: "#FFFFFF" },
};

/** Clay palette gradients: name -> [light, base, dark] */
const PALETTE: Record<string, [string, string, string]> = {
  red: ["#FCA5A5", "#EF4444", "#991B1B"],
  orange: ["#FDBA74", "#F97316", "#9A3412"],
  amber: ["#FDE68A", "#F59E0B", "#92400E"],
  yellow: ["#FEF08A", "#FACC15", "#A16207"],
  lime: ["#D9F99D", "#84CC16", "#3F6212"],
  green: ["#86EFAC", "#22C55E", "#166534"],
  teal: ["#5EEAD4", "#14B8A6", "#115E59"],
  cyan: ["#A5F3FC", "#06B6D4", "#155E75"],
  blue: ["#93C5FD", "#3B82F6", "#1E3A8A"],
  violet: ["#C4B5FD", "#8B5CF6", "#4C1D95"],
  purple: ["#E9D5FF", "#A855F7", "#581C87"],
  pink: ["#FBCFE8", "#EC4899", "#9D174D"],
  white: ["#FFFFFF", "#F1F5F9", "#94A3B8"],
  cream: ["#FFF7ED", "#FDE68A", "#D97706"],
  wood: ["#FCD9A8", "#D99A4E", "#8A5A24"],
  gold: ["#FEF3C7", "#FBBF24", "#B45309"],
  dark: ["#64748B", "#334155", "#0F172A"],
  brown: ["#D6A05E", "#92400E", "#451A03"],
};

const F = (p: string, name: string) => `url(#${p}-${name})`;
const OUTLINE = "rgba(10,10,40,0.28)";

function Defs({ p, cfg }: { p: string; cfg: CoverConfig }) {
  return (
    <defs>
      <linearGradient id={`${p}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={cfg.sky[0]} />
        <stop offset="55%" stopColor={cfg.sky[1]} />
        <stop offset="100%" stopColor={cfg.sky[2]} />
      </linearGradient>
      {Object.entries(PALETTE).map(([name, [light, base, dark]]) => (
        <linearGradient key={name} id={`${p}-${name}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="48%" stopColor={base} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
      ))}
      <radialGradient id={`${p}-glow`} cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
        <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}-glass`} cx="35%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
      </radialGradient>
      <radialGradient id={`${p}-vignette`} cx="50%" cy="46%" r="78%">
        <stop offset="62%" stopColor="#000000" stopOpacity="0" />
        <stop offset="100%" stopColor="#020617" stopOpacity="0.42" />
      </radialGradient>
    </defs>
  );
}

const CONFETTI_COLORS = ["#FDE047", "#FFFFFF", "#F9A8D4", "#67E8F9", "#A3E635", "#FDBA74"];

function Sparkle({ x, y, s, fill = "#FFFFFF", opacity = 0.95 }: { x: number; y: number; s: number; fill?: string; opacity?: number }) {
  return (
    <path
      d={`M${x} ${y - s} Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

function Cloud({ x, y, s = 1, opacity = 0.95 }: { x: number; y: number; s?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <ellipse cx="0" cy="6" rx="34" ry="13" fill="#E0F2FE" />
      <circle cx="-16" cy="0" r="14" fill="#FFFFFF" />
      <circle cx="2" cy="-7" r="18" fill="#FFFFFF" />
      <circle cx="19" cy="0" r="13" fill="#FFFFFF" />
      <ellipse cx="-4" cy="-9" rx="12" ry="5" fill="#FFFFFF" opacity="0.9" />
    </g>
  );
}

/** Distant + midground environment, drawn in 320x200 local space, bottom-aligned. */
function EnvLayer({ p, cfg }: { p: string; cfg: CoverConfig }) {
  switch (cfg.env) {
    case "city":
      return (
        <g>
          {[[0, 62, 44, 138], [40, 88, 36, 112], [72, 48, 40, 152], [208, 54, 42, 146], [246, 84, 34, 116], [276, 64, 44, 136]].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill={i % 2 ? "#1E3A8A" : "#172554"} opacity="0.75" />
              {Array.from({ length: 12 }).map((_, j) => (
                <rect key={j} x={x + 6 + (j % 3) * (w / 3)} y={y + 10 + Math.floor(j / 3) * 22} width="7" height="10" rx="1.5" fill={j % 3 === 0 ? "#FDE68A" : "#BAE6FD"} opacity={j % 3 === 0 ? 0.95 : 0.55} />
              ))}
            </g>
          ))}
          <circle cx="286" cy="34" r="19" fill="#FDE047" opacity="0.95" />
          <circle cx="286" cy="34" r="27" fill="#FDE047" opacity="0.25" />
          <Cloud x={52} y={30} s={0.8} opacity={0.9} />
        </g>
      );
    case "hills":
    case "candy":
      return (
        <g>
          <circle cx="42" cy="36" r="22" fill="#FEF08A" />
          <circle cx="42" cy="36" r="32" fill="#FEF08A" opacity="0.3" />
          <path d="M0 138 Q70 92 150 126 T320 116 V200 H0 Z" fill="#FFFFFF" opacity="0.18" />
          <path d="M0 162 Q90 122 180 152 T320 146 V200 H0 Z" fill="#000000" opacity="0.16" />
          {cfg.env === "candy" &&
            [[26, 128], [296, 118], [262, 142]].map(([x, y], i) => (
              <g key={i} opacity="0.8">
                <rect x={x - 2} y={y} width="4" height="34" fill="#FFFFFF" />
                <circle cx={x} cy={y - 8} r="14" fill={["#F472B6", "#38BDF8", "#A3E635"][i]} />
                <path d={`M${x - 9} ${y - 14} a11 11 0 0 1 18 10`} fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
              </g>
            ))}
          <Cloud x={258} y={34} s={0.85} opacity={0.85} />
          <Cloud x={120} y={24} s={0.6} opacity={0.7} />
        </g>
      );
    case "sky":
      return (
        <g>
          <circle cx="292" cy="32" r="20" fill="#FDE047" />
          <circle cx="292" cy="32" r="30" fill="#FDE047" opacity="0.28" />
          <Cloud x={44} y={40} s={0.95} />
          <Cloud x={150} y={24} s={0.65} opacity={0.8} />
          <Cloud x={238} y={66} s={0.75} opacity={0.75} />
          <Cloud x={66} y={104} s={0.7} opacity={0.55} />
          <Cloud x={282} y={140} s={0.9} opacity={0.6} />
          {[[96, 58], [120, 48], [206, 40]].map(([x, y], i) => (
            <path key={i} d={`M${x - 8} ${y} q8 -7 16 0 q8 -7 16 0`} fill="none" stroke="#0C4A6E" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />
          ))}
        </g>
      );
    case "grid":
    case "arcade":
      return (
        <g>
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="118" x2={160 + (i - 4) * 74} y2="200" stroke={cfg.env === "grid" ? "#22C55E" : "#EC4899"} strokeWidth="2" opacity="0.4" />
          ))}
          {[126, 140, 158, 180].map((y, i) => (
            <line key={`h${i}`} x1="0" y1={y} x2="320" y2={y} stroke={cfg.env === "grid" ? "#22C55E" : "#EC4899"} strokeWidth="2" opacity={0.25 + i * 0.1} />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <circle key={i} cx={(i * 67) % 320} cy={12 + ((i * 37) % 92)} r={i % 4 === 0 ? 2.6 : 1.6} fill="#FFFFFF" opacity={0.5 + (i % 3) * 0.2} />
          ))}
        </g>
      );
    case "room":
      return (
        <g>
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={i * 64} y1="0" x2={i * 64} y2="168" stroke="#FFFFFF" strokeWidth="3" opacity="0.14" />
          ))}
          <rect x="0" y="164" width="320" height="36" fill="#000000" opacity="0.22" />
          <rect x="238" y="26" width="66" height="8" rx="3" fill="#7C2D12" opacity="0.65" />
          {[248, 268, 288].map((x, i) => (
            <circle key={x} cx={x} cy={16} r="10" fill={["#FDE047", "#38BDF8", "#A3E635"][i]} opacity="0.9" />
          ))}
          <circle cx="30" cy="30" r="17" fill="#FFFFFF" opacity="0.35" />
          <circle cx="30" cy="30" r="12" fill="#FEF3C7" opacity="0.9" />
        </g>
      );
    case "lab":
      return (
        <g opacity="0.55">
          {[44, 96].map((y) => (
            <rect key={y} x="0" y={y} width="320" height="6" fill="#0F172A" opacity="0.5" />
          ))}
          {[[18, 14], [52, 20], [268, 12], [296, 22], [24, 68], [288, 66]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x} y={y} width="16" height="30" rx="5" fill={["#F472B6", "#FACC15", "#38BDF8", "#A3E635", "#FB923C", "#C084FC"][i]} opacity="0.75" />
              <rect x={x + 4} y={y - 6} width="8" height="8" rx="2" fill="#E2E8F0" opacity="0.8" />
            </g>
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={(i * 83) % 320} cy={130 + ((i * 29) % 58)} r={3 + (i % 3) * 2} fill="#FFFFFF" opacity="0.22" />
          ))}
        </g>
      );
    case "hall":
      return (
        <g>
          {[14, 272].map((x) => (
            <g key={x} opacity="0.8">
              <rect x={x} y="18" width="34" height="150" rx="5" fill="#334155" />
              <rect x={x - 4} y="10" width="42" height="14" rx="4" fill="#F59E0B" opacity="0.85" />
              <rect x={x - 4} y="162" width="42" height="14" rx="4" fill="#F59E0B" opacity="0.85" />
              {[8, 17, 26].map((dx) => (
                <line key={dx} x1={x + dx} y1="28" x2={x + dx} y2="158" stroke="#0F172A" strokeWidth="3" opacity="0.55" />
              ))}
            </g>
          ))}
          <path d="M70 168 V66 a90 58 0 0 1 180 0 V168" fill="none" stroke="#F59E0B" strokeWidth="5" opacity="0.4" />
          <circle cx="160" cy="30" r="26" fill="#FDE68A" opacity="0.22" />
        </g>
      );
    case "paper":
      return (
        <g>
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 46} y1="0" x2={i * 46} y2="200" stroke="#FFFFFF" strokeWidth="2" opacity="0.16" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="320" y2={i * 40} stroke="#FFFFFF" strokeWidth="2" opacity="0.16" />
          ))}
          {["7", "3", "9", "5", "1", "8"].map((n, i) => (
            <text key={i} x={22 + i * 52} y={i % 2 ? 178 : 40} fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="30" fill="#FFFFFF" opacity="0.22" transform={`rotate(${i % 2 ? 10 : -10} ${22 + i * 52} ${i % 2 ? 178 : 40})`}>
              {n}
            </text>
          ))}
        </g>
      );
    case "table":
      return (
        <g>
          <ellipse cx="160" cy="196" rx="210" ry="86" fill="#166534" opacity="0.85" />
          <ellipse cx="160" cy="190" rx="180" ry="70" fill="#15803D" opacity="0.8" />
          <ellipse cx="160" cy="186" rx="150" ry="56" fill="none" stroke="#FDE68A" strokeWidth="3" opacity="0.45" />
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx={(i * 71) % 320} cy={14 + ((i * 41) % 70)} r="2" fill="#FFFFFF" opacity="0.55" />
          ))}
        </g>
      );
    case "dark":
      return (
        <g>
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={i} cx={(i * 59) % 320} cy={8 + ((i * 43) % 150)} r={i % 5 === 0 ? 3 : 1.7} fill="#FFFFFF" opacity={0.35 + (i % 4) * 0.16} />
          ))}
          <circle cx="288" cy="30" r="16" fill="#FEF9C3" opacity="0.95" />
          <circle cx="281" cy="25" r="13" fill={cfg.sky[1]} opacity="0.9" />
        </g>
      );
    case "rays":
    default:
      return (
        <g>
          {Array.from({ length: 12 }).map((_, i) => (
            <polygon
              key={i}
              points="160,104 138,-70 182,-70"
              fill="#FFFFFF"
              opacity={i % 2 ? 0.13 : 0.05}
              transform={`rotate(${i * 30} 160 104)`}
            />
          ))}
          <path d="M0 168 Q80 140 160 160 T320 154 V200 H0 Z" fill="#000000" opacity="0.2" />
        </g>
      );
  }
}

function Background({ p, cfg, W, H }: { p: string; cfg: CoverConfig; W: number; H: number }) {
  return (
    <g>
      <rect x="0" y="0" width={W} height={H} fill={F(p, "sky")} />
      <rect x="0" y="0" width={W} height={H} fill={F(p, "glow")} />
      {/* confetti dots scattered through the air */}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = ((i * 97 + 23) % 320) * (W / 320);
        const y = ((i * 61 + 17) % 190) * (H / 200);
        return i % 3 === 0 ? (
          <rect key={i} x={x} y={y} width="7" height="3.4" rx="1.7" fill={CONFETTI_COLORS[i % CONFETTI_COLORS.length]} opacity="0.75" transform={`rotate(${(i * 47) % 160} ${x} ${y})`} />
        ) : (
          <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 3.2 : 2.1} fill={CONFETTI_COLORS[i % CONFETTI_COLORS.length]} opacity="0.7" />
        );
      })}
      <g transform={`translate(${(W - 320) / 2} ${H - 200})`}>
        <EnvLayer p={p} cfg={cfg} />
      </g>
      {/* foreground ground band */}
      <path d={`M0 ${H - 26} Q ${W * 0.3} ${H - 40} ${W * 0.55} ${H - 30} T ${W} ${H - 34} V ${H} H 0 Z`} fill={cfg.ground} opacity="0.55" />
    </g>
  );
}

function CoverTitle({ cfg, W, H, portrait }: { cfg: CoverConfig; W: number; H: number; portrait: boolean }) {
  const longest = Math.max(...cfg.lines.map((l) => l.length));
  const size = Math.max(24, Math.min(portrait ? 44 : 39, (W - 22) / (longest * 0.6)));
  const lineH = size * 0.98;
  const firstBaseline = cfg.titlePos === "top" ? 12 + size * 0.84 : H - 14 - lineH * (cfg.lines.length - 1);
  return (
    <g transform={`rotate(-2 ${W / 2} ${firstBaseline})`}>
      {cfg.lines.map((line, i) => {
        const y = firstBaseline + i * lineH;
        const common = {
          x: W / 2,
          y,
          textAnchor: "middle" as const,
          fontFamily: "Nunito, 'Arial Rounded MT Bold', sans-serif",
          fontWeight: 900,
          fontSize: size,
          letterSpacing: 0.5,
        };
        return (
          <g key={line}>
            {/* hard drop shadow */}
            <text {...common} y={y + 4.5} fill="#0B0620" opacity="0.55" stroke="#0B0620" strokeWidth={size * 0.2} paintOrder="stroke" strokeLinejoin="round">
              {line}
            </text>
            <text {...common} fill={cfg.titleColors[i % 2]} stroke="#160B33" strokeWidth={size * 0.19} paintOrder="stroke" strokeLinejoin="round">
              {line}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Ribbon({ cfg, W, H, portrait }: { cfg: CoverConfig; W: number; H: number; portrait: boolean }) {
  const w = cfg.ribbon.length * 7.6 + 22;
  const x = portrait ? W / 2 : W - w / 2 - 10;
  const y = portrait ? H - 24 : cfg.titlePos === "top" ? H - 20 : 22;
  return (
    <g transform={`translate(${x} ${y}) rotate(-7)`}>
      <rect x={-w / 2} y={-10} width={w} height="23" rx="11.5" fill="#0B0620" opacity="0.4" transform="translate(0 3.5)" />
      <rect x={-w / 2} y={-10} width={w} height="23" rx="11.5" fill={cfg.ribbonBg} stroke="#FFFFFF" strokeWidth="2.6" />
      <ellipse cx={-w / 4} cy={-5} rx={w / 4.4} ry="3.4" fill="#FFFFFF" opacity="0.45" />
      <text x="0" y="5.5" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="12.5" letterSpacing="0.4" fill={cfg.ribbonFg}>
        {cfg.ribbon}
      </text>
    </g>
  );
}

/* ---------------- clay shape helpers (320x200 scene space) ---------------- */

function GroundShadow({ x, y, rx, ry = 10, opacity = 0.35 }: { x: number; y: number; rx: number; ry?: number; opacity?: number }) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#05021A" opacity={opacity} />;
}

function Gloss({ x, y, rx, ry, rotate = -24, opacity = 0.75 }: { x: number; y: number; rx: number; ry: number; rotate?: number; opacity?: number }) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#FFFFFF" opacity={opacity} transform={`rotate(${rotate} ${x} ${y})`} />;
}

type FruitKind = "apple" | "orange" | "cherry" | "lemon" | "grape" | "strawberry" | "melon";

function Fruit({ p, kind, x, y, s = 1 }: { p: string; kind: FruitKind; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === "apple" && (
        <g>
          <path d="M0 17 C-17 17 -25 3 -21 -10 C-18 -20 -6 -21 0 -14 C6 -21 18 -20 21 -10 C25 3 17 17 0 17 Z" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.6" />
          <path d="M0 -14 q1 -8 6 -11" fill="none" stroke="#7C4A1E" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M5 -24 q12 -5 15 3 q-10 6 -15 -3 Z" fill={F(p, "green")} />
          <Gloss x={-9} y={-7} rx={6} ry={3.4} />
        </g>
      )}
      {kind === "orange" && (
        <g>
          <circle r="19" fill={F(p, "orange")} stroke={OUTLINE} strokeWidth="1.6" />
          <path d="M0 -18 q2 -7 7 -9" fill="none" stroke="#7C4A1E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M6 -26 q12 -4 14 4 q-10 5 -14 -4 Z" fill={F(p, "green")} />
          {[[-8, 4], [6, 9], [10, -4], [-3, 13]].map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r="1.7" fill="#9A3412" opacity="0.5" />
          ))}
          <Gloss x={-8} y={-9} rx={6.5} ry={3.6} />
        </g>
      )}
      {kind === "cherry" && (
        <g>
          <path d="M-11 4 Q-6 -16 8 -24 M13 8 Q12 -10 8 -24" fill="none" stroke="#3F6212" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M8 -24 q14 -6 17 3 q-11 7 -17 -3 Z" fill={F(p, "green")} />
          <circle cx="-12" cy="11" r="13" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.6" />
          <circle cx="14" cy="15" r="12" fill={F(p, "pink")} stroke={OUTLINE} strokeWidth="1.6" />
          <Gloss x={-17} y={5} rx={4.6} ry={2.8} />
          <Gloss x={9} y={9} rx={4.2} ry={2.6} />
        </g>
      )}
      {kind === "lemon" && (
        <g transform="rotate(-24)">
          <ellipse rx="21" ry="15" fill={F(p, "yellow")} stroke={OUTLINE} strokeWidth="1.6" />
          <circle cx="-20" cy="0" r="4.4" fill={F(p, "yellow")} />
          <circle cx="20" cy="0" r="4.4" fill={F(p, "yellow")} />
          <Gloss x={-7} y={-7} rx={7} ry={3.2} />
        </g>
      )}
      {kind === "grape" && (
        <g>
          <path d="M0 -20 q2 -7 8 -9" fill="none" stroke="#7C4A1E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M7 -28 q13 -4 15 5 q-11 5 -15 -5 Z" fill={F(p, "green")} />
          {[[-11, -9], [0, -12], [11, -9], [-6, 2], [6, 2], [0, 13]].map(([dx, dy], i) => (
            <g key={i}>
              <circle cx={dx} cy={dy} r="9.5" fill={F(p, "purple")} stroke={OUTLINE} strokeWidth="1.4" />
              <circle cx={dx - 3} cy={dy - 3.4} r="2.6" fill="#FFFFFF" opacity="0.75" />
            </g>
          ))}
        </g>
      )}
      {kind === "strawberry" && (
        <g>
          <path d="M0 20 C-16 8 -19 -4 -13 -12 C-7 -19 7 -19 13 -12 C19 -4 16 8 0 20 Z" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.6" />
          <path d="M-13 -12 q6 -8 13 -3 q7 -5 13 3 q-7 3 -13 1 q-6 2 -13 -1 Z" fill={F(p, "green")} />
          {[[-7, -2], [0, 3], [7, -2], [-4, 9], [4, 9]].map(([dx, dy], i) => (
            <ellipse key={i} cx={dx} cy={dy} rx="1.7" ry="2.6" fill="#FDE68A" />
          ))}
          <Gloss x={-8} y={-6} rx={4.6} ry={2.8} />
        </g>
      )}
      {kind === "melon" && (
        <g>
          <ellipse rx="24" ry="19" fill={F(p, "green")} stroke={OUTLINE} strokeWidth="1.6" />
          {[9, 16, 22].map((rx) => (
            <ellipse key={rx} rx={rx} ry="18" fill="none" stroke="#14532D" strokeWidth="4.4" opacity="0.55" />
          ))}
          <path d="M0 -19 q3 -6 9 -7" fill="none" stroke="#3F6212" strokeWidth="3.4" strokeLinecap="round" />
          <Gloss x={-11} y={-10} rx={7} ry={3.6} />
        </g>
      )}
    </g>
  );
}

function Tile({ p, x, y, size, rotate, grad, fruit }: { p: string; x: number; y: number; size: number; rotate: number; grad: string; fruit: FruitKind }) {
  const h = size / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-h} y={-h + 7} width={size} height={size} rx={size * 0.2} fill="#1E0A4A" opacity="0.55" />
      <rect x={-h} y={-h} width={size} height={size} rx={size * 0.2} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
      <rect x={-h + 6} y={-h + 6} width={size - 12} height={size - 12} rx={size * 0.15} fill="#FFF7ED" />
      <rect x={-h + 6} y={-h + 6} width={size - 12} height={(size - 12) * 0.42} rx={size * 0.15} fill="#FFFFFF" opacity="0.75" />
      <Fruit p={p} kind={fruit} x={0} y={2} s={size / 62} />
      <Gloss x={-h + size * 0.26} y={-h + 11} rx={size * 0.2} ry={4.4} opacity={0.85} />
    </g>
  );
}

function Bubble({ p, x, y, r, grad, opacity = 1 }: { p: string; x: number; y: number; r: number; grad: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
      <circle cx={x} cy={y} r={r} fill={F(p, "glass")} />
      <Gloss x={x - r * 0.36} y={y - r * 0.42} rx={r * 0.34} ry={r * 0.18} opacity={0.95} />
      <circle cx={x + r * 0.42} cy={y + r * 0.48} r={r * 0.13} fill="#FFFFFF" opacity="0.55" />
    </g>
  );
}

function WrappedCandy({ p, x, y, s, grad, accent, rotate = 0 }: { p: string; x: number; y: number; s: number; grad: string; accent: string; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M-26 0 L-52 -20 L-46 0 L-52 20 Z" fill={F(p, accent)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M26 0 L52 -20 L46 0 L52 20 Z" fill={F(p, accent)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
      <circle r="30" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
      <path d="M-20 -20 a28 28 0 0 1 40 40" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.9" />
      <path d="M-27 6 a28 28 0 0 0 20 20" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.65" />
      <circle r="9" fill="#FFFFFF" opacity="0.92" />
      <Gloss x={-13} y={-17} rx={11} ry={5.4} opacity={0.9} />
    </g>
  );
}

function Gem({ p, x, y, s, grad, rotate = 0 }: { p: string; x: number; y: number; s: number; grad: string; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <polygon points="-24,-14 24,-14 12,26 -12,26" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="-24,-14 -10,-26 10,-26 24,-14" fill="#FFFFFF" opacity="0.55" />
      <polygon points="-24,-14 0,-14 -12,26" fill="#FFFFFF" opacity="0.28" />
      <polygon points="0,-14 24,-14 12,26" fill="#000000" opacity="0.16" />
      <line x1="-24" y1="-14" x2="24" y2="-14" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.8" />
      <Gloss x={-10} y={-19} rx={9} ry={3.6} opacity={0.95} />
    </g>
  );
}

function Lollipop({ p, x, y, s, grad, rotate = 0 }: { p: string; x: number; y: number; s: number; grad: string; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <rect x="-3.4" y="16" width="6.8" height="52" rx="3.4" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.4" />
      <circle r="27" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
      <path d="M0 0 m-19 0 a19 19 0 1 1 19 19 a13 13 0 1 0 -13 -13 a7 7 0 1 1 7 7" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.92" />
      <Gloss x={-12} y={-16} rx={10} ry={4.6} opacity={0.9} />
    </g>
  );
}

/** Chunky front-facing hero car. w = body width, cy = body centre. */
function CarFront({ p, x, y, w, grad, dark = "#1E293B" }: { p: string; x: number; y: number; w: number; grad: string; dark?: string }) {
  const h = w * 0.52;
  return (
    <g transform={`translate(${x} ${y})`}>
      <GroundShadow x={0} y={h * 0.56} rx={w * 0.52} ry={w * 0.07} />
      {/* mirrors */}
      <rect x={-w * 0.56} y={-h * 0.34} width={w * 0.11} height={h * 0.2} rx={w * 0.04} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
      <rect x={w * 0.45} y={-h * 0.34} width={w * 0.11} height={h * 0.2} rx={w * 0.04} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
      {/* cabin */}
      <path d={`M${-w * 0.36} ${-h * 0.18} L${-w * 0.27} ${-h * 0.78} Q${-w * 0.24} ${-h * 0.92} ${-w * 0.12} ${-h * 0.92} L${w * 0.12} ${-h * 0.92} Q${w * 0.24} ${-h * 0.92} ${w * 0.27} ${-h * 0.78} L${w * 0.36} ${-h * 0.18} Z`} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={`M${-w * 0.29} ${-h * 0.24} L${-w * 0.215} ${-h * 0.72} Q${-w * 0.2} ${-h * 0.8} ${-w * 0.11} ${-h * 0.8} L${w * 0.11} ${-h * 0.8} Q${w * 0.2} ${-h * 0.8} ${w * 0.215} ${-h * 0.72} L${w * 0.29} ${-h * 0.24} Z`} fill={F(p, "cyan")} opacity="0.92" />
      <path d={`M${-w * 0.2} ${-h * 0.76} L${-w * 0.05} ${-h * 0.26} L${w * 0.05} ${-h * 0.26} L${-w * 0.08} ${-h * 0.76} Z`} fill="#FFFFFF" opacity="0.55" />
      {/* body */}
      <rect x={-w / 2} y={-h * 0.3} width={w} height={h * 0.82} rx={w * 0.13} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2.2" />
      <rect x={-w / 2} y={-h * 0.3} width={w} height={h * 0.3} rx={w * 0.13} fill="#FFFFFF" opacity="0.28" />
      {/* headlights */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <circle cx={side * w * 0.35} cy={h * 0.02} r={w * 0.085} fill="#FEF9C3" stroke="#92400E" strokeWidth="2.4" />
          <circle cx={side * w * 0.35} cy={h * 0.02} r={w * 0.045} fill="#FDE047" />
          <circle cx={side * w * 0.325} cy={-h * 0.03} r={w * 0.02} fill="#FFFFFF" />
        </g>
      ))}
      {/* grille + smile bumper */}
      <rect x={-w * 0.17} y={-h * 0.06} width={w * 0.34} height={h * 0.2} rx={h * 0.09} fill={dark} />
      {[-0.1, -0.035, 0.035, 0.1].map((dx) => (
        <line key={dx} x1={w * dx} y1={-h * 0.03} x2={w * dx} y2={h * 0.11} stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      ))}
      <rect x={-w * 0.46} y={h * 0.3} width={w * 0.92} height={h * 0.17} rx={h * 0.08} fill={dark} />
      <rect x={-w * 0.11} y={h * 0.32} width={w * 0.22} height={h * 0.13} rx="3" fill="#FFFFFF" />
      {/* wheels */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <rect x={side * w * 0.42 - w * 0.075} y={h * 0.34} width={w * 0.15} height={h * 0.34} rx={w * 0.05} fill="#0F172A" />
          <rect x={side * w * 0.42 - w * 0.075} y={h * 0.34} width={w * 0.15} height={h * 0.12} rx={w * 0.05} fill="#334155" />
        </g>
      ))}
      <Gloss x={-w * 0.3} y={-h * 0.2} rx={w * 0.16} ry={h * 0.07} opacity={0.65} />
    </g>
  );
}

/** Chunky side-profile car facing right. */
function CarSide({ p, x, y, w, grad }: { p: string; x: number; y: number; w: number; grad: string }) {
  const h = w * 0.34;
  return (
    <g transform={`translate(${x} ${y})`}>
      <GroundShadow x={0} y={h * 0.62} rx={w * 0.52} ry={w * 0.055} />
      <path d={`M${-w * 0.28} ${-h * 0.32} L${-w * 0.14} ${-h * 0.95} Q${-w * 0.1} ${-h * 1.08} ${w * 0.02} ${-h * 1.08} L${w * 0.16} ${-h * 1.08} Q${w * 0.26} ${-h * 1.08} ${w * 0.34} ${-h * 0.4} Z`} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={`M${-w * 0.2} ${-h * 0.4} L${-w * 0.1} ${-h * 0.9} L${w * 0.0} ${-h * 0.9} L${w * 0.0} ${-h * 0.4} Z`} fill={F(p, "cyan")} />
      <path d={`M${w * 0.04} ${-h * 0.4} L${w * 0.04} ${-h * 0.9} L${w * 0.15} ${-h * 0.9} Q${w * 0.22} ${-h * 0.88} ${w * 0.27} ${-h * 0.4} Z`} fill={F(p, "cyan")} />
      <path d={`M${-w * 0.5} ${h * 0.28} Q${-w * 0.52} ${-h * 0.28} ${-w * 0.34} ${-h * 0.34} L${w * 0.34} ${-h * 0.34} Q${w * 0.52} ${-h * 0.3} ${w * 0.5} ${h * 0.1} Q${w * 0.5} ${h * 0.42} ${w * 0.38} ${h * 0.42} L${-w * 0.38} ${h * 0.42} Q${-w * 0.5} ${h * 0.42} ${-w * 0.5} ${h * 0.28} Z`} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x={-w * 0.5} y={-h * 0.34} width={w} height={h * 0.24} fill="#FFFFFF" opacity="0.25" />
      <circle cx={w * 0.45} cy={-h * 0.08} r={w * 0.038} fill="#FEF9C3" stroke="#92400E" strokeWidth="2" />
      <rect x={-w * 0.5} y={-h * 0.14} width={w * 0.05} height={h * 0.2} rx="3" fill="#EF4444" />
      <line x1={w * 0.02} y1={-h * 0.3} x2={w * 0.02} y2={h * 0.36} stroke={OUTLINE} strokeWidth="2.4" />
      <rect x={w * 0.07} y={-h * 0.16} width={w * 0.07} height={h * 0.11} rx="3" fill="#0F172A" opacity="0.6" />
      {[-0.32, 0.32].map((dx) => (
        <g key={dx}>
          <circle cx={w * dx} cy={h * 0.44} r={w * 0.095} fill="#0F172A" />
          <circle cx={w * dx} cy={h * 0.44} r={w * 0.052} fill="#CBD5E1" />
          <circle cx={w * dx} cy={h * 0.44} r={w * 0.02} fill="#475569" />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={w * dx + Math.cos((a * Math.PI) / 180) * w * 0.036} cy={h * 0.44 + Math.sin((a * Math.PI) / 180) * w * 0.036} r={w * 0.011} fill="#64748B" />
          ))}
        </g>
      ))}
      <Gloss x={-w * 0.26} y={-h * 0.24} rx={w * 0.15} ry={h * 0.09} opacity={0.6} />
    </g>
  );
}

function Cone({ p, x, y, s = 1 }: { p: string; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <GroundShadow x={0} y={24} rx={22} ry={5} />
      <path d="M-13 22 L-5 -20 Q0 -26 5 -20 L13 22 Z" fill={F(p, "orange")} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M-9.5 6 L9.5 6 L11.5 16 L-11.5 16 Z" fill="#FFFFFF" />
      <rect x="-19" y="20" width="38" height="7" rx="3" fill={F(p, "orange")} stroke={OUTLINE} strokeWidth="1.6" />
      <Gloss x={-5} y={-12} rx={3.4} ry={7} rotate={8} opacity={0.7} />
    </g>
  );
}

function ParkingSign({ p, x, y, s = 1 }: { p: string; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="18" width="6" height="58" fill="#94A3B8" />
      <rect x="-24" y="-26" width="48" height="48" rx="9" fill={F(p, "blue")} stroke="#FFFFFF" strokeWidth="4" />
      <text x="0" y="15" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="38" fill="#FFFFFF">
        P
      </text>
      <Gloss x={-11} y={-18} rx={11} ry={4} opacity={0.55} />
    </g>
  );
}

function Spool({ p, x, y, s, grad, rotate = 0 }: { p: string; x: number; y: number; s: number; grad: string; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <GroundShadow x={0} y={34} rx={24} ry={5.5} />
      <rect x="-17" y="-30" width="34" height="60" rx="9" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
      {[-20, -10, 0, 10, 20].map((dy) => (
        <path key={dy} d={`M-17 ${dy} Q0 ${dy + 7} 17 ${dy}`} fill="none" stroke="#000000" strokeWidth="2.6" opacity="0.22" />
      ))}
      {[-15, -5, 5, 15].map((dy) => (
        <path key={dy} d={`M-17 ${dy} Q0 ${dy + 7} 17 ${dy}`} fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.4" />
      ))}
      <rect x="-22" y="-40" width="44" height="13" rx="5" fill={F(p, "wood")} stroke={OUTLINE} strokeWidth="1.8" />
      <rect x="-22" y="27" width="44" height="13" rx="5" fill={F(p, "wood")} stroke={OUTLINE} strokeWidth="1.8" />
      <ellipse cx="0" cy="-40" rx="13" ry="3.6" fill="#8A5A24" opacity="0.55" />
      <Gloss x={-9} y={-16} rx={4.4} ry={13} rotate={6} opacity={0.55} />
    </g>
  );
}

function YarnBall({ p, x, y, r, grad }: { p: string; x: number; y: number; r: number; grad: string }) {
  return (
    <g>
      <GroundShadow x={x} y={y + r * 0.92} rx={r * 0.95} ry={r * 0.22} />
      <circle cx={x} cy={y} r={r} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
      {[-0.55, -0.2, 0.15, 0.5].map((t, i) => (
        <path key={i} d={`M${x - r * 0.92} ${y + r * t} Q${x} ${y + r * t + r * 0.34} ${x + r * 0.92} ${y + r * t - r * 0.12}`} fill="none" stroke={i % 2 ? "#FFFFFF" : "#000000"} strokeWidth={r * 0.11} opacity={i % 2 ? 0.35 : 0.2} />
      ))}
      {[-0.5, 0, 0.5].map((t, i) => (
        <path key={i} d={`M${x + r * t} ${y - r * 0.9} Q${x + r * t + r * 0.3} ${y} ${x + r * t - r * 0.1} ${y + r * 0.9}`} fill="none" stroke="#000000" strokeWidth={r * 0.09} opacity="0.16" />
      ))}
      <Gloss x={x - r * 0.36} y={y - r * 0.44} rx={r * 0.34} ry={r * 0.17} opacity={0.7} />
    </g>
  );
}

/** Glass test tube with stacked liquid layers (bottom -> top grads). */
function Tube({ p, x, y, w, h, layers, rotate = 0 }: { p: string; x: number; y: number; w: number; h: number; layers: string[]; rotate?: number }) {
  const layerH = (h - 14) / 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2 - w / 2} a${w / 2} ${w / 2} 0 0 1 ${-w} 0 Z`} fill="#FFFFFF" opacity="0.16" />
      {layers.map((grad, i) => {
        const top = h / 2 - 6 - (i + 1) * layerH;
        const isBottom = i === 0;
        return (
          <path
            key={i}
            d={
              isBottom
                ? `M${-w / 2 + 3.5} ${top + 4} Q0 ${top - 3} ${w / 2 - 3.5} ${top + 4} V${h / 2 - w / 2} a${w / 2 - 3.5} ${w / 2 - 3.5} 0 0 1 ${-(w - 7)} 0 Z`
                : `M${-w / 2 + 3.5} ${top + 4} Q0 ${top - 3} ${w / 2 - 3.5} ${top + 4} V${top + layerH + 4} H${-w / 2 + 3.5} Z`
            }
            fill={F(p, grad)}
          />
        );
      })}
      {[[ -0.22, 0.3], [0.18, 0.12], [-0.08, -0.05], [0.24, 0.36]].map(([dx, dy], i) => (
        <circle key={i} cx={w * dx} cy={h * dy} r={2.6 + (i % 2)} fill="#FFFFFF" opacity="0.65" />
      ))}
      <path d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2 - w / 2} a${w / 2} ${w / 2} 0 0 1 ${-w} 0 Z`} fill="none" stroke="#FFFFFF" strokeWidth="3.4" opacity="0.95" />
      <rect x={-w / 2 - 3} y={-h / 2 - 5} width={w + 6} height="9" rx="4.5" fill="#FFFFFF" opacity="0.9" />
      <rect x={-w / 2 + 5} y={-h / 2 + 8} width="6" height={h - 34} rx="3" fill="#FFFFFF" opacity="0.55" />
    </g>
  );
}

type CardSymbol = "star" | "heart" | "moon" | "bolt" | "gem" | "question";

function Symbol({ p, kind, x, y, s, grad }: { p: string; kind: CardSymbol; x: number; y: number; s: number; grad: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === "star" && <polygon points="0,-24 6.5,-8 23,-7 10.5,3.5 14.5,20 0,11 -14.5,20 -10.5,3.5 -23,-7 -6.5,-8" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />}
      {kind === "heart" && <path d="M0 19 C-24 2 -18 -19 -7 -19 C-2 -19 0 -15 0 -11 C0 -15 2 -19 7 -19 C18 -19 24 2 0 19 Z" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />}
      {kind === "moon" && (
        <g>
          <path d="M14 -20 a23 23 0 1 0 8 34 a18 18 0 1 1 -8 -34 Z" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
          <Sparkle x={13} y={-13} s={7} fill="#FDE047" />
        </g>
      )}
      {kind === "bolt" && <polygon points="7,-25 -14,5 -2,5 -7,25 16,-7 3,-7" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />}
      {kind === "gem" && <Gem p={p} x={0} y={0} s={0.95} grad={grad} />}
      {kind === "question" && (
        <text x="0" y="17" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="46" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1">
          ?
        </text>
      )}
    </g>
  );
}

function PlayCard({ p, x, y, w, h, rotate, symbol, grad, back = false }: { p: string; x: number; y: number; w: number; h: number; rotate: number; symbol: CardSymbol; grad: string; back?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={w * 0.14} fill="#0B0620" opacity="0.45" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.14} fill={back ? F(p, "violet") : F(p, "white")} stroke={OUTLINE} strokeWidth="2" />
      {back ? (
        <g>
          <rect x={-w / 2 + 6} y={-h / 2 + 6} width={w - 12} height={h - 12} rx={w * 0.1} fill="none" stroke="#FFFFFF" strokeWidth="2.6" opacity="0.75" />
          {[-0.24, 0, 0.24].map((dx) =>
            [-0.3, -0.05, 0.2].map((dy) => <circle key={`${dx}-${dy}`} cx={w * dx} cy={h * dy} r="3.4" fill="#FFFFFF" opacity="0.5" />)
          )}
          <Symbol p={p} kind="question" x={0} y={0} s={w / 64} grad={grad} />
        </g>
      ) : (
        <g>
          <circle r={w * 0.34} fill={F(p, grad)} opacity="0.18" />
          <Symbol p={p} kind={symbol} x={0} y={0} s={w / 60} grad={grad} />
          <Gloss x={-w * 0.24} y={-h * 0.38} rx={w * 0.22} ry={4.4} opacity={0.8} />
        </g>
      )}
    </g>
  );
}

function Block({ p, x, y, size, grad, rotate = 0 }: { p: string; x: number; y: number; size: number; grad: string; rotate?: number }) {
  const h = size / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-h} y={-h + 4} width={size} height={size} rx={size * 0.18} fill="#0B0620" opacity="0.45" />
      <rect x={-h} y={-h} width={size} height={size} rx={size * 0.18} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
      <rect x={-h + 4} y={-h + 4} width={size - 8} height={size - 8} rx={size * 0.13} fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.55" />
      <Gloss x={-h + size * 0.28} y={-h + 7} rx={size * 0.2} ry={3.6} opacity={0.85} />
    </g>
  );
}

function ChessPiece({ p, kind, x, y, s, scheme }: { p: string; kind: "king" | "queen" | "pawn"; x: number; y: number; s: number; scheme: "white" | "dark" | "gold" }) {
  const grad = scheme === "white" ? "white" : scheme === "gold" ? "gold" : "dark";
  const accent = scheme === "dark" ? "#FBBF24" : "#B45309";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <GroundShadow x={0} y={4} rx={30} ry={6} />
      {/* body */}
      <path d="M-15 -58 Q-19 -30 -24 -12 L24 -12 Q19 -30 15 -58 Q0 -50 -15 -58 Z" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M-15 -58 Q-19 -30 -24 -12 L-8 -12 Q-12 -34 -9 -54 Z" fill="#FFFFFF" opacity={scheme === "dark" ? 0.22 : 0.55} />
      <rect x="-19" y="-66" width="38" height="11" rx="5" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
      <rect x="-27" y="-13" width="54" height="12" rx="5.5" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
      <rect x="-31" y="-2" width="62" height="9" rx="4.5" fill={scheme === "dark" ? "#0F172A" : F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
      {kind === "pawn" && <circle cy="-82" r="16" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />}
      {kind === "king" && (
        <g>
          <path d="M-16 -66 a16 13 0 0 1 32 0 Z" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
          <path d="M0 -104 v20 M-8 -95 h16" stroke={accent} strokeWidth="6.5" strokeLinecap="round" />
          <circle cy="-80" r="4.4" fill={accent} />
        </g>
      )}
      {kind === "queen" && (
        <g>
          <path d="M-18 -64 L-21 -90 L-9 -76 L0 -96 L9 -76 L21 -90 L18 -64 Q0 -57 -18 -64 Z" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          {[-21, 0, 21].map((dx, i) => (
            <circle key={dx} cx={dx} cy={i === 1 ? -99 : -93} r="5" fill={accent} stroke={OUTLINE} strokeWidth="1.4" />
          ))}
          <circle cy="-72" r="4.6" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.6" />
        </g>
      )}
      <Gloss x={-11} y={-44} rx={4.6} ry={13} rotate={8} opacity={scheme === "dark" ? 0.4 : 0.75} />
    </g>
  );
}

function Dice({ p, x, y, size, rotate, value, grad = "white", dot = "#DC2626" }: { p: string; x: number; y: number; size: number; rotate: number; value: number; grad?: string; dot?: string }) {
  const h = size / 2;
  const spots: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [[-0.26, -0.26], [0.26, 0.26]],
    3: [[-0.27, -0.27], [0, 0], [0.27, 0.27]],
    5: [[-0.27, -0.27], [0.27, -0.27], [0, 0], [-0.27, 0.27], [0.27, 0.27]],
    6: [[-0.27, -0.3], [0.27, -0.3], [-0.27, 0], [0.27, 0], [-0.27, 0.3], [0.27, 0.3]],
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-h} y={-h + 5} width={size} height={size} rx={size * 0.2} fill="#0B0620" opacity="0.45" />
      <rect x={-h} y={-h} width={size} height={size} rx={size * 0.2} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="2" />
      {(spots[value] ?? spots[5]).map(([dx, dy], i) => (
        <g key={i}>
          <circle cx={size * dx} cy={size * dy} r={size * 0.105} fill={dot} />
          <circle cx={size * dx - size * 0.03} cy={size * dy - size * 0.035} r={size * 0.035} fill="#FFFFFF" opacity="0.8" />
        </g>
      ))}
      <Gloss x={-h + size * 0.28} y={-h + 8} rx={size * 0.2} ry={4} opacity={0.85} />
    </g>
  );
}

function Token({ p, x, y, s, grad }: { p: string; x: number; y: number; s: number; grad: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <GroundShadow x={0} y={17} rx={15} ry={4} />
      <path d="M-8 -6 Q-11 6 -14 13 L14 13 Q11 6 8 -6 Q0 -2 -8 -6 Z" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cy="-15" r="10.5" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
      <ellipse cx="0" cy="15" rx="16" ry="4.6" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.6" />
      <Gloss x={-4.5} y={-19} rx={4} ry={2.6} opacity={0.9} />
    </g>
  );
}

function CheckBadge({ p, x, y, r }: { p: string; x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y + 3} r={r} fill="#0B0620" opacity="0.4" />
      <circle cx={x} cy={y} r={r} fill={F(p, "green")} stroke="#FFFFFF" strokeWidth="3.4" />
      <path d={`M${x - r * 0.45} ${y + r * 0.02} l${r * 0.32} ${r * 0.34} l${r * 0.58} ${-r * 0.66}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" />
      <Gloss x={x - r * 0.36} y={y - r * 0.48} rx={r * 0.36} ry={r * 0.17} opacity={0.8} />
    </g>
  );
}

function Coin({ p, x, y, r }: { p: string; x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={F(p, "gold")} stroke="#B45309" strokeWidth="2" />
      <circle cx={x} cy={y} r={r * 0.68} fill="none" stroke="#B45309" strokeWidth="1.8" opacity="0.65" />
      <polygon points="0,-1 0.24,-0.32 0.95,-0.31 0.38,0.12 0.59,0.81 0,0.4 -0.59,0.81 -0.38,0.12 -0.95,-0.31 -0.24,-0.32" fill="#FEF3C7" transform={`translate(${x} ${y}) scale(${r * 0.52})`} />
      <Gloss x={x - r * 0.36} y={y - r * 0.46} rx={r * 0.34} ry={r * 0.16} opacity={0.9} />
    </g>
  );
}

/* ---------------- per-game subject scenes ---------------- */

function sceneTripleTile(p: string): ReactElement {
  return (
    <g>
      <Tile p={p} x={36} y={64} size={62} rotate={-16} grad="cyan" fruit="lemon" />
      <Tile p={p} x={288} y={60} size={62} rotate={15} grad="lime" fruit="grape" />
      <Tile p={p} x={82} y={104} size={96} rotate={-9} grad="pink" fruit="cherry" />
      <Tile p={p} x={240} y={104} size={96} rotate={9} grad="amber" fruit="orange" />
      <Tile p={p} x={161} y={96} size={112} rotate={-2} grad="violet" fruit="apple" />
      {/* tray */}
      <g>
        <rect x="52" y="156" width="216" height="38" rx="14" fill="#2A0A5E" />
        <rect x="52" y="150" width="216" height="38" rx="14" fill={F(p, "violet")} stroke={OUTLINE} strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={62 + i * 29} y="157" width="24" height="24" rx="7" fill="#1E0A4A" opacity="0.75" />
        ))}
        <Fruit p={p} kind="apple" x={74} y={168} s={0.42} />
        <Fruit p={p} kind="apple" x={103} y={168} s={0.42} />
        <Fruit p={p} kind="cherry" x={132} y={166} s={0.4} />
        <Gloss x={110} y={155} rx={44} ry={4.4} opacity={0.5} />
      </g>
      <Sparkle x={118} y={44} s={11} fill="#FDE047" />
      <Sparkle x={214} y={40} s={8} />
    </g>
  );
}

function sceneParkingJam(p: string): ReactElement {
  return (
    <g>
      {/* road */}
      <path d="M0 200 L74 138 H246 L320 200 Z" fill="#1E293B" />
      <path d="M0 200 L74 138 H246 L320 200 Z" fill="none" stroke="#FDE047" strokeWidth="3" opacity="0.5" />
      {[150, 168, 188].map((y, i) => (
        <rect key={y} x={150 - i * 6} y={y} width={20 + i * 12} height="5" rx="2.5" fill="#FDE047" opacity="0.9" />
      ))}
      <CarSide p={p} x={52} y={112} w={118} grad="blue" />
      <g transform="translate(272 108) scale(-1 1)">
        <CarSide p={p} x={0} y={0} w={112} grad="amber" />
      </g>
      <CarFront p={p} x={160} y={116} w={196} grad="red" />
      <ParkingSign p={p} x={296} y={66} s={0.82} />
      <Cone p={p} x={34} y={158} s={0.95} />
      <Cone p={p} x={292} y={164} s={0.8} />
      {/* exit arrow */}
      <g transform="translate(30 62) rotate(-8)">
        <rect x="-24" y="-15" width="48" height="30" rx="8" fill={F(p, "green")} stroke="#FFFFFF" strokeWidth="3" />
        <path d="M-13 0 H9 M2 -8 L12 0 L2 8" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Sparkle x={238} y={52} s={9} fill="#FDE047" />
    </g>
  );
}

function sceneWoolConnect(p: string): ReactElement {
  const stitches: ReactElement[] = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 11; c++) {
      const x = 52 + c * 12.4;
      const y = 66 + r * 13.4;
      stitches.push(<path key={`${r}-${c}`} d={`M${x} ${y} l5 6 l5 -6`} fill="none" stroke="#FFFFFF" strokeWidth="2.1" opacity="0.32" strokeLinecap="round" />);
    }
  }
  return (
    <g>
      {/* knitted picture frame */}
      <g transform="rotate(-3 116 106)">
        <rect x="34" y="48" width="164" height="118" rx="12" fill="#4A1030" opacity="0.5" transform="translate(0 6)" />
        <rect x="34" y="48" width="164" height="118" rx="12" fill={F(p, "wood")} stroke={OUTLINE} strokeWidth="2.2" />
        <rect x="46" y="60" width="140" height="94" rx="7" fill="#7DD3FC" />
        <circle cx="158" cy="82" r="15" fill="#FDE047" stroke="#F59E0B" strokeWidth="3" />
        <path d="M46 128 Q92 104 130 122 T186 118 V154 H46 Z" fill="#4ADE80" />
        <path d="M46 142 Q104 122 186 138 V154 H46 Z" fill="#22C55E" />
        {/* house */}
        <rect x="76" y="104" width="40" height="32" fill="#FFF7ED" stroke={OUTLINE} strokeWidth="1.6" />
        <path d="M70 106 L96 84 L122 106 Z" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="90" y="118" width="13" height="18" rx="5" fill="#92400E" />
        <rect x="80" y="110" width="9" height="9" fill="#FDE68A" />
        {/* tree */}
        <rect x="140" y="116" width="7" height="20" fill="#92400E" />
        <circle cx="143" cy="104" r="17" fill="#16A34A" />
        <circle cx="132" cy="114" r="11" fill="#22C55E" />
        <circle cx="154" cy="114" r="11" fill="#15803D" />
        {stitches}
        <Gloss x={84} y={56} rx={40} ry={4.6} opacity={0.55} />
      </g>
      {/* solid yarn strands from picture bottom to spools */}
      <path d="M120 162 C 160 188, 196 150, 222 138" fill="none" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
      <path d="M140 164 C 180 192, 232 164, 262 152" fill="none" stroke="#06B6D4" strokeWidth="6" strokeLinecap="round" />
      <Spool p={p} x={224} y={128} s={1.12} grad="pink" rotate={-5} />
      <Spool p={p} x={272} y={142} s={1.0} grad="cyan" rotate={6} />
      <YarnBall p={p} x={52} y={162} r={25} grad="lime" />
      <path d="M74 174 q26 10 44 -2" fill="none" stroke="#84CC16" strokeWidth="5" strokeLinecap="round" />
      <Sparkle x={282} y={58} s={10} fill="#FDE047" />
      <Sparkle x={26} y={38} s={7} />
    </g>
  );
}

function sceneSweetPop(p: string): ReactElement {
  return (
    <g>
      <Lollipop p={p} x={52} y={96} s={1.05} grad="cyan" rotate={-12} />
      <Lollipop p={p} x={272} y={92} s={0.95} grad="lime" rotate={12} />
      <Gem p={p} x={96} y={58} s={0.95} grad="violet" rotate={-10} />
      <Gem p={p} x={230} y={54} s={0.85} grad="amber" rotate={12} />
      <WrappedCandy p={p} x={160} y={110} s={1.55} grad="pink" accent="amber" rotate={-6} />
      {/* gumdrops along the bottom */}
      {[34, 82, 238, 288].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 22} 192 a22 26 0 0 1 44 0 Z`} fill={F(p, ["cyan", "lime", "violet", "orange"][i])} stroke={OUTLINE} strokeWidth="1.8" />
          {[-10, 0, 10].map((dx) => (
            <circle key={dx} cx={x + dx} cy={178 + Math.abs(dx) * 0.5} r="2.6" fill="#FFFFFF" opacity="0.85" />
          ))}
          <Gloss x={x - 9} y={172} rx={7} ry={3.6} opacity={0.8} />
        </g>
      ))}
      <WrappedCandy p={p} x={108} y={168} s={0.62} grad="cyan" accent="pink" rotate={14} />
      <WrappedCandy p={p} x={216} y={170} s={0.62} grad="amber" accent="violet" rotate={-14} />
      <Sparkle x={160} y={40} s={11} fill="#FDE047" />
      <Sparkle x={34} y={52} s={7} />
      <Sparkle x={292} y={146} s={8} fill="#FDE047" />
    </g>
  );
}

function sceneBubbleShooter(p: string): ReactElement {
  const rows: [number, string[]][] = [
    [82, ["red", "cyan", "amber", "pink", "lime", "violet"]],
    [114, ["cyan", "pink", "lime", "red", "violet", "amber"]],
    [146, ["amber", "lime", "violet", "cyan", "pink"]],
  ];
  return (
    <g>
      {rows.map(([y, colors], r) =>
        colors.map((grad, i) => <Bubble key={`${r}-${i}`} p={p} x={52 + i * 44 + (r === 2 ? 22 : 0)} y={y} r={23} grad={grad} />)
      )}
      {/* aim dots */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={160 + i * 3} cy={196 - i * 13} r="3.4" fill="#FFFFFF" opacity={0.9 - i * 0.22} />
      ))}
      {/* cannon */}
      <g transform="translate(160 196)">
        <path d="M-52 4 L-34 -34 H34 L52 4 Z" fill={F(p, "violet")} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="-58" y="-2" width="116" height="12" rx="6" fill={F(p, "dark")} />
        <g transform="rotate(-7)">
          <rect x="-13" y="-72" width="26" height="48" rx="11" fill={F(p, "amber")} stroke={OUTLINE} strokeWidth="2" />
          <rect x="-16" y="-78" width="32" height="14" rx="7" fill={F(p, "orange")} stroke={OUTLINE} strokeWidth="2" />
        </g>
        <circle cy="-30" r="13" fill={F(p, "cyan")} stroke="#FFFFFF" strokeWidth="3" />
        <Gloss x={-26} y={-26} rx={16} ry={4.4} opacity={0.55} />
      </g>
      <Bubble p={p} x={150} y={118} r={17} grad="red" />
      <Sparkle x={30} y={52} s={9} fill="#A5F3FC" />
      <Sparkle x={296} y={66} s={8} fill="#FDE047" />
    </g>
  );
}

function sceneWaterSort(p: string): ReactElement {
  return (
    <g>
      {/* shelf */}
      <rect x="14" y="178" width="292" height="13" rx="5" fill={F(p, "wood")} stroke={OUTLINE} strokeWidth="1.8" />
      <GroundShadow x={70} y={180} rx={30} ry={5} />
      <GroundShadow x={132} y={180} rx={30} ry={5} />
      <GroundShadow x={194} y={180} rx={30} ry={5} />
      <Tube p={p} x={70} y={118} w={48} h={122} layers={["red", "cyan", "amber", "pink"]} />
      <Tube p={p} x={132} y={118} w={48} h={122} layers={["lime", "violet", "red"]} />
      <Tube p={p} x={194} y={118} w={48} h={122} layers={["cyan", "cyan", "cyan"]} />
      <Tube p={p} x={252} y={124} w={44} h={110} layers={["amber", "pink"]} />
      {/* pouring tube + stream */}
      <path d="M248 88 q4 24 2 40" fill="none" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      <Tube p={p} x={282} y={66} w={38} h={88} layers={["pink", "pink"]} rotate={-118} />
      {[[252, 104], [246, 122], [258, 116]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.6" fill="#F9A8D4" />
      ))}
      <CheckBadge p={p} x={194} y={52} r={17} />
      <Sparkle x={36} y={48} s={9} fill="#A5F3FC" />
      <Sparkle x={112} y={40} s={7} fill="#FDE047" />
    </g>
  );
}

function sceneNeonSnake(p: string): ReactElement {
  const path = "M38 162 H148 a27 27 0 0 0 0-54 H86 a27 27 0 0 1 0-54 h96";
  return (
    <g>
      <path d={path} fill="none" stroke="#052E16" strokeWidth="38" strokeLinecap="round" />
      <path d={path} fill="none" stroke="#22C55E" strokeWidth="30" strokeLinecap="round" opacity="0.35" />
      <path d={path} fill="none" stroke={F(p, "lime")} strokeWidth="25" strokeLinecap="round" />
      <path d={path} fill="none" stroke="#14532D" strokeWidth="25" strokeLinecap="round" strokeDasharray="3 21" opacity="0.45" />
      <path d={path} fill="none" stroke="#ECFCCB" strokeWidth="7" strokeLinecap="round" strokeDasharray="2 22" opacity="0.75" transform="translate(0 -6)" />
      {/* tail tip */}
      <circle cx="38" cy="162" r="10" fill={F(p, "green")} />
      {/* head */}
      <g transform="translate(196 54)">
        <circle r="24" fill={F(p, "lime")} stroke="#14532D" strokeWidth="3" />
        <ellipse cx="8" cy="8" rx="13" ry="9" fill="#D9F99D" />
        <circle cx="7" cy="-8" r="6.4" fill="#FFFFFF" />
        <circle cx="9.4" cy="-8" r="3.2" fill="#052E16" />
        <circle cx="-9" cy="-10" r="5.4" fill="#FFFFFF" />
        <circle cx="-7.4" cy="-10" r="2.7" fill="#052E16" />
        <path d="M20 6 h13 M33 6 l7 -5 M33 6 l7 5" fill="none" stroke="#EF4444" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <Gloss x={-10} y={-14} rx={9} ry={4.4} opacity={0.8} />
      </g>
      <Fruit p={p} kind="apple" x={268} y={138} s={1.65} />
      <Coin p={p} x={268} y={66} r={17} />
      <Coin p={p} x={52} y={104} r={12} />
      <Sparkle x={238} y={104} s={9} fill="#A3E635" />
      <Sparkle x={34} y={44} s={7} fill="#FDE047" />
    </g>
  );
}

function sceneMemoryMatch(p: string): ReactElement {
  return (
    <g>
      <g transform="rotate(-27 160 196)">
        <PlayCard p={p} x={160} y={118} w={74} h={104} rotate={0} symbol="heart" grad="pink" />
      </g>
      <g transform="rotate(27 160 196)">
        <PlayCard p={p} x={160} y={118} w={74} h={104} rotate={0} symbol="moon" grad="amber" />
      </g>
      <g transform="rotate(-13.5 160 196)">
        <PlayCard p={p} x={160} y={112} w={78} h={110} rotate={0} symbol="bolt" grad="amber" back />
      </g>
      <g transform="rotate(13.5 160 196)">
        <PlayCard p={p} x={160} y={112} w={78} h={110} rotate={0} symbol="gem" grad="cyan" />
      </g>
      <PlayCard p={p} x={160} y={108} w={84} h={118} rotate={-2} symbol="star" grad="amber" />
      <Coin p={p} x={44} y={168} r={16} />
      <Coin p={p} x={280} y={168} r={16} />
      <Sparkle x={52} y={54} s={10} fill="#FDE047" />
      <Sparkle x={272} y={50} s={8} />
    </g>
  );
}

function sceneBubblePop(p: string): ReactElement {
  return (
    <g>
      <Bubble p={p} x={86} y={104} r={52} grad="cyan" opacity={0.92} />
      <Bubble p={p} x={196} y={80} r={40} grad="pink" opacity={0.92} />
      <Bubble p={p} x={262} y={128} r={34} grad="amber" opacity={0.92} />
      <Bubble p={p} x={150} y={150} r={30} grad="lime" opacity={0.92} />
      <Bubble p={p} x={40} y={160} r={22} grad="violet" opacity={0.9} />
      <Bubble p={p} x={292} y={58} r={20} grad="cyan" opacity={0.9} />
      <Bubble p={p} x={128} y={56} r={17} grad="amber" opacity={0.9} />
      {/* pop burst */}
      <g transform="translate(238 156)">
        <polygon points="0,-30 7,-11 26,-18 13,-4 30,3 12,8 20,24 4,14 -4,30 -9,12 -27,18 -16,3 -31,-5 -13,-8 -20,-24 -6,-13" fill={F(p, "yellow")} stroke="#B45309" strokeWidth="2.4" strokeLinejoin="round" />
        <text y="7" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="17" fill="#9A3412">
          POP
        </text>
      </g>
      {/* bubble wand */}
      <g transform="translate(58 196) rotate(24)">
        <rect x="-4.5" y="-58" width="9" height="62" rx="4.5" fill={F(p, "pink")} stroke={OUTLINE} strokeWidth="1.6" />
        <circle cy="-76" r="21" fill="#FFFFFF" opacity="0.25" stroke={F(p, "pink")} strokeWidth="7" />
        <circle cy="-76" r="15" fill={F(p, "glass")} />
      </g>
      <Sparkle x={176} y={128} s={10} fill="#FFFFFF" />
      <Sparkle x={44} y={66} s={8} fill="#FDE047" />
    </g>
  );
}

function sceneReactionTap(p: string): ReactElement {
  return (
    <g>
      {/* speed lines */}
      {[[18, 84, 62], [10, 116, 52], [258, 96, 52], [266, 132, 44], [30, 152, 46]].map(([x, y, len], i) => (
        <line key={i} x1={x} y1={y} x2={x + len} y2={y} stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity={0.55 - (i % 3) * 0.12} />
      ))}
      {/* target rings */}
      <GroundShadow x={148} y={184} rx={72} ry={10} />
      <circle cx="148" cy="118" r="68" fill={F(p, "white")} stroke={OUTLINE} strokeWidth="2.4" />
      <circle cx="148" cy="118" r="53" fill={F(p, "red")} />
      <circle cx="148" cy="118" r="38" fill={F(p, "white")} />
      <circle cx="148" cy="118" r="24" fill={F(p, "red")} />
      <Gloss x={112} y={72} rx={30} ry={11} opacity={0.55} />
      {/* lightning bolt hero */}
      <g transform="translate(148 116) rotate(6)">
        <polygon points="16,-64 -34,12 -8,12 -18,64 38,-16 10,-16" fill="#7C2D12" opacity="0.45" transform="translate(4 6)" strokeLinejoin="round" />
        <polygon points="16,-64 -34,12 -8,12 -18,64 38,-16 10,-16" fill={F(p, "yellow")} stroke="#92400E" strokeWidth="3.4" strokeLinejoin="round" />
        <polygon points="16,-64 -34,12 -8,12 -2,-16 10,-16" fill="#FFFFFF" opacity="0.5" />
      </g>
      {/* stopwatch */}
      <g transform="translate(262 66)">
        <rect x="-7" y="-46" width="14" height="12" rx="4" fill={F(p, "dark")} />
        <rect x="-16" y="-38" width="32" height="9" rx="4.5" fill={F(p, "dark")} />
        <circle r="34" fill={F(p, "white")} stroke={F(p, "dark")} strokeWidth="7" />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1={Math.cos((a * Math.PI) / 180) * 23} y1={Math.sin((a * Math.PI) / 180) * 23} x2={Math.cos((a * Math.PI) / 180) * 28} y2={Math.sin((a * Math.PI) / 180) * 28} stroke="#334155" strokeWidth="3.4" strokeLinecap="round" />
        ))}
        <line x1="0" y1="0" x2="14" y2="-17" stroke="#EF4444" strokeWidth="4.6" strokeLinecap="round" />
        <circle r="4.6" fill="#334155" />
        <Gloss x={-13} y={-18} rx={12} ry={5.4} opacity={0.8} />
      </g>
      {/* tap ripples */}
      {[13, 22, 31].map((r, i) => (
        <circle key={r} cx="58" cy="160" r={r} fill="none" stroke="#FFFFFF" strokeWidth="4" opacity={0.85 - i * 0.26} />
      ))}
      <circle cx="58" cy="160" r="6.5" fill="#FFFFFF" />
      <Sparkle x={222} y={150} s={9} fill="#FDE047" />
    </g>
  );
}

function sceneBrickBreaker(p: string): ReactElement {
  const rows: string[][] = [
    ["red", "amber", "cyan", "lime", "pink"],
    ["violet", "lime", "pink", "amber", "cyan"],
    ["cyan", "pink", "red", "violet", "amber"],
  ];
  return (
    <g>
      {rows.map((row, r) =>
        row.map((grad, c) => {
          if (r === 2 && c === 2) return null;
          const x = 38 + c * 56 + (r % 2) * 8;
          const y = 72 + r * 27;
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={y + 4} width="50" height="21" rx="6" fill="#0B0620" opacity="0.5" />
              <rect x={x} y={y} width="50" height="21" rx="6" fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" />
              <rect x={x + 4} y={y + 3} width="42" height="6" rx="3" fill="#FFFFFF" opacity="0.5" />
              {r === 1 && c === 3 && <path d={`M${x + 12} ${y + 3} l8 7 l-6 6 l9 4`} fill="none" stroke="#0B0620" strokeWidth="2.2" opacity="0.55" />}
            </g>
          );
        })
      )}
      {/* falling brick chunk */}
      <g transform="translate(168 138) rotate(18)">
        <rect x="-22" y="-10" width="44" height="20" rx="6" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.8" />
        <rect x="-18" y="-7" width="36" height="5.4" rx="2.7" fill="#FFFFFF" opacity="0.5" />
      </g>
      {/* ball + trail */}
      {[[206, 158, 6], [222, 146, 8], [240, 132, 10]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.28 + i * 0.2} />
      ))}
      <circle cx="196" cy="158" r="13" fill={F(p, "white")} stroke={OUTLINE} strokeWidth="2" />
      <Gloss x={191} y={152} rx={5.4} ry={3} opacity={0.95} />
      {/* paddle */}
      <g>
        <GroundShadow x={128} y={188} rx={64} ry={7} />
        <rect x="64" y="172" width="128" height="17" rx="8.5" fill={F(p, "amber")} stroke={OUTLINE} strokeWidth="2.2" />
        <rect x="72" y="175.5" width="112" height="5.4" rx="2.7" fill="#FFFFFF" opacity="0.65" />
        <circle cx="128" cy="180.5" r="5" fill="#92400E" opacity="0.65" />
      </g>
      <Sparkle x={44} y={148} s={9} fill="#F9A8D4" />
      <Sparkle x={288} y={104} s={8} fill="#FDE047" />
    </g>
  );
}

function Platform({ p, x, y, w }: { p: string; x: number; y: number; w: number }) {
  return (
    <g>
      <path d={`M${x} ${y + 8} h${w} l-12 20 h-${w - 24} Z`} fill={F(p, "brown")} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
      <rect x={x - 4} y={y} width={w + 8} height="15" rx="7.5" fill={F(p, "green")} stroke={OUTLINE} strokeWidth="1.8" />
      <rect x={x} y={y + 2.4} width={w} height="5" rx="2.5" fill="#BBF7D0" opacity="0.85" />
      {[0.18, 0.5, 0.82].map((t) => (
        <path key={t} d={`M${x + w * t} ${y + 1} q-2 -8 -6 -10 M${x + w * t} ${y + 1} q1 -9 6 -11`} fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" />
      ))}
    </g>
  );
}

function sceneSkyHop(p: string): ReactElement {
  return (
    <g>
      <Platform p={p} x={6} y={166} w={96} />
      <Platform p={p} x={104} y={140} w={92} />
      <Platform p={p} x={196} y={108} w={92} />
      <Platform p={p} x={240} y={64} w={76} />
      {/* flag */}
      <g transform="translate(292 64)">
        <rect x="-2.4" y="-44" width="4.8" height="46" fill="#92400E" />
        <path d="M2 -44 L30 -35 L2 -25 Z" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cy="-46" r="4.6" fill={F(p, "gold")} />
      </g>
      {/* jump arc dots */}
      <path d="M64 150 Q104 96 142 104" fill="none" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" strokeDasharray="0.1 13" opacity="0.9" />
      {/* hero ball character */}
      <g transform="translate(150 96)">
        <ellipse cx="4" cy="46" rx="30" ry="7" fill="#075985" opacity="0.35" />
        <path d="M-30 8 q-16 4 -20 16" fill="none" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
        <path d="M30 4 q17 -4 23 -16" fill="none" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
        <circle r="36" fill={F(p, "amber")} stroke={OUTLINE} strokeWidth="2.4" />
        <ellipse cx="0" cy="16" rx="19" ry="14" fill="#FEF3C7" opacity="0.9" />
        <circle cx="-12" cy="-8" r="7" fill="#FFFFFF" />
        <circle cx="12" cy="-8" r="7" fill="#FFFFFF" />
        <circle cx="-10.4" cy="-9.4" r="3.6" fill="#1E293B" />
        <circle cx="13.6" cy="-9.4" r="3.6" fill="#1E293B" />
        <circle cx="-11.8" cy="-11" r="1.4" fill="#FFFFFF" />
        <circle cx="12.2" cy="-11" r="1.4" fill="#FFFFFF" />
        <path d="M-9 7 Q0 15 10 6" fill="none" stroke="#92400E" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="-22" cy="4" r="6" fill="#FB923C" opacity="0.75" />
        <circle cx="23" cy="3" r="6" fill="#FB923C" opacity="0.75" />
        <path d="M-8 -35 q4 -10 13 -12" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
        <Gloss x={-15} y={-22} rx={13} ry={6} opacity={0.85} />
        {/* feet */}
        <ellipse cx="-15" cy="37" rx="11" ry="6" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.6" />
        <ellipse cx="16" cy="37" rx="11" ry="6" fill={F(p, "red")} stroke={OUTLINE} strokeWidth="1.6" />
      </g>
      <Coin p={p} x={224} y={76} r={14} />
      <Coin p={p} x={86} y={112} r={12} />
      <Coin p={p} x={262} y={140} r={12} />
      <Sparkle x={44} y={66} s={9} fill="#FDE047" />
    </g>
  );
}

function sceneBlockBlast(p: string): ReactElement {
  const pattern = [
    "rcalpgv.",
    "cal.pgrc",
    "alpg.rc a".replace(" ", ""),
    "pg.rcalp",
    "g.rcalpg",
    ".calpg.r",
    "rcalpgv.",
    "calpgrca",
  ];
  const grads: Record<string, string> = { r: "red", c: "cyan", a: "amber", l: "lime", p: "pink", g: "green", v: "violet" };
  const cell = 16.4;
  const bx = 160 - cell * 4;
  const by = 47;
  return (
    <g>
      {/* burst rays behind board */}
      {Array.from({ length: 10 }).map((_, i) => (
        <polygon key={i} points="160,122 150,6 170,6" fill="#FDE047" opacity={i % 2 ? 0.16 : 0.07} transform={`rotate(${i * 36} 160 122)`} />
      ))}
      <g transform="rotate(-2 160 122)">
        <rect x={bx - 9} y={by - 9 + 6} width={cell * 8 + 18} height={cell * 8 + 18} rx="16" fill="#0B0620" opacity="0.55" />
        <rect x={bx - 9} y={by - 9} width={cell * 8 + 18} height={cell * 8 + 18} rx="16" fill={F(p, "dark")} stroke="#FFFFFF" strokeWidth="2.6" />
        {pattern.map((row, r) =>
          row.split("").map((ch, c) => {
            const x = bx + c * cell;
            const y = by + r * cell;
            if (ch === ".") return <rect key={`${r}-${c}`} x={x + 1.4} y={y + 1.4} width={cell - 2.8} height={cell - 2.8} rx="4" fill="#FFFFFF" opacity="0.13" />;
            return (
              <g key={`${r}-${c}`}>
                <rect x={x + 1.2} y={y + 1.2} width={cell - 2.4} height={cell - 2.4} rx="4.4" fill={F(p, grads[ch])} stroke={OUTLINE} strokeWidth="1.1" />
                <rect x={x + 3.4} y={y + 3} width={cell - 6.8} height="3.6" rx="1.8" fill="#FFFFFF" opacity="0.6" />
              </g>
            );
          })
        )}
      </g>
      {/* exploding blocks flying out */}
      <Block p={p} x={46} y={74} size={38} grad="pink" rotate={-18} />
      <Block p={p} x={34} y={138} size={30} grad="cyan" rotate={14} />
      <Block p={p} x={280} y={66} size={40} grad="amber" rotate={16} />
      <Block p={p} x={292} y={140} size={30} grad="lime" rotate={-14} />
      <Block p={p} x={66} y={182} size={26} grad="violet" rotate={22} />
      <Block p={p} x={262} y={184} size={26} grad="red" rotate={-20} />
      <Sparkle x={88} y={44} s={9} fill="#FDE047" />
      <Sparkle x={238} y={40} s={8} />
    </g>
  );
}

function sceneFruitMerge(p: string): ReactElement {
  return (
    <g>
      <Fruit p={p} kind="grape" x={52} y={84} s={1.15} />
      <Fruit p={p} kind="strawberry" x={272} y={80} s={1.3} />
      <Fruit p={p} kind="cherry" x={96} y={56} s={1.05} />
      <Fruit p={p} kind="lemon" x={232} y={52} s={1.0} />
      {/* giant watermelon */}
      <g transform="translate(160 108)">
        <GroundShadow x={0} y={58} rx={62} ry={10} />
        <ellipse rx="62" ry="56" fill={F(p, "green")} stroke={OUTLINE} strokeWidth="2.4" />
        {[20, 38, 54].map((rx) => (
          <ellipse key={rx} rx={rx} ry="54" fill="none" stroke="#14532D" strokeWidth="9" opacity="0.5" />
        ))}
        <path d="M0 -56 q4 -12 15 -14" fill="none" stroke="#3F6212" strokeWidth="6" strokeLinecap="round" />
        <path d="M14 -68 q20 -8 26 5 q-17 10 -26 -5 Z" fill={F(p, "lime")} stroke={OUTLINE} strokeWidth="1.6" />
        {/* happy face */}
        <circle cx="-19" cy="-8" r="7.4" fill="#FFFFFF" />
        <circle cx="19" cy="-8" r="7.4" fill="#FFFFFF" />
        <circle cx="-17.6" cy="-9.6" r="3.8" fill="#052E16" />
        <circle cx="20.4" cy="-9.6" r="3.8" fill="#052E16" />
        <path d="M-13 10 Q0 21 14 9" fill="none" stroke="#052E16" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="-34" cy="7" r="7.4" fill="#4ADE80" opacity="0.8" />
        <circle cx="35" cy="6" r="7.4" fill="#4ADE80" opacity="0.8" />
        <Gloss x={-30} y={-34} rx={20} ry={9} opacity={0.65} />
      </g>
      <Fruit p={p} kind="orange" x={74} y={140} s={1.5} />
      <Fruit p={p} kind="apple" x={250} y={142} s={1.45} />
      {/* crate */}
      <g>
        <path d="M52 158 H268 L254 198 H66 Z" fill={F(p, "wood")} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
        {[170, 184].map((y) => (
          <line key={y} x1={56 + (y - 158) * 0.35} y1={y} x2={264 - (y - 158) * 0.35} y2={y} stroke="#8A5A24" strokeWidth="3.4" opacity="0.65" />
        ))}
        {[104, 160, 216].map((x) => (
          <line key={x} x1={x} y1="159" x2={x - (x - 160) * 0.12} y2="197" stroke="#8A5A24" strokeWidth="3.4" opacity="0.5" />
        ))}
        <rect x="46" y="150" width="228" height="13" rx="6" fill={F(p, "brown")} stroke={OUTLINE} strokeWidth="2" />
      </g>
      {/* watermelon slice in front */}
      <g transform="translate(160 156) scale(0.78)">
        <path d="M-40 -6 a40 40 0 0 0 80 0 Z" fill="#16A34A" stroke={OUTLINE} strokeWidth="2" />
        <path d="M-34 -6 a34 34 0 0 0 68 0 Z" fill="#FEF9C3" />
        <path d="M-29 -6 a29 29 0 0 0 58 0 Z" fill={F(p, "red")} />
        {[[-16, 8], [0, 14], [16, 8], [-8, 18], [9, 19]].map(([dx, dy], i) => (
          <ellipse key={i} cx={dx} cy={dy} rx="2.4" ry="3.6" fill="#1F2937" transform={`rotate(${dx} ${dx} ${dy})`} />
        ))}
      </g>
      <Sparkle x={36} y={128} s={8} fill="#FDE047" />
      <Sparkle x={292} y={122} s={9} />
    </g>
  );
}

function sceneSudoku(p: string): ReactElement {
  const cell = 15.4;
  const bx = 58;
  const by = 40;
  const numbers: [number, number, string, string][] = [
    [0, 0, "5", "#0F766E"], [0, 2, "3", "#334155"], [0, 5, "7", "#334155"],
    [1, 1, "6", "#334155"], [1, 4, "9", "#E11D48"], [1, 7, "2", "#334155"],
    [2, 3, "8", "#334155"], [2, 6, "4", "#0F766E"],
    [3, 0, "9", "#334155"], [3, 5, "1", "#334155"], [3, 8, "6", "#E11D48"],
    [4, 2, "4", "#0F766E"], [4, 4, "5", "#F59E0B"], [4, 7, "3", "#334155"],
    [5, 1, "7", "#334155"], [5, 6, "9", "#334155"],
    [6, 0, "2", "#E11D48"], [6, 4, "6", "#334155"], [6, 8, "1", "#0F766E"],
    [7, 3, "5", "#334155"], [7, 7, "8", "#334155"],
    [8, 2, "7", "#334155"], [8, 5, "4", "#0F766E"], [8, 8, "9", "#334155"],
  ];
  return (
    <g>
      <g transform="rotate(-3 128 122)">
        <rect x={bx - 8} y={by - 8 + 6} width={cell * 9 + 16} height={cell * 9 + 16} rx="14" fill="#04211F" opacity="0.5" />
        <rect x={bx - 8} y={by - 8} width={cell * 9 + 16} height={cell * 9 + 16} rx="14" fill={F(p, "white")} stroke={OUTLINE} strokeWidth="2.2" />
        {/* highlighted 3x3 box + cell */}
        <rect x={bx + cell * 3} y={by + cell * 3} width={cell * 3} height={cell * 3} fill="#FDE68A" opacity="0.65" />
        <rect x={bx + cell * 4} y={by + cell * 4} width={cell} height={cell} fill="#F59E0B" opacity="0.85" />
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <line x1={bx + i * cell} y1={by} x2={bx + i * cell} y2={by + cell * 9} stroke="#0F766E" strokeWidth={i % 3 === 0 ? 2.8 : 1.1} opacity={i % 3 === 0 ? 0.9 : 0.4} />
            <line x1={bx} y1={by + i * cell} x2={bx + cell * 9} y2={by + i * cell} stroke="#0F766E" strokeWidth={i % 3 === 0 ? 2.8 : 1.1} opacity={i % 3 === 0 ? 0.9 : 0.4} />
          </g>
        ))}
        {numbers.map(([r, c, n, fill]) => (
          <text key={`${r}-${c}`} x={bx + c * cell + cell / 2} y={by + r * cell + cell * 0.74} textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="12.5" fill={fill}>
            {n}
          </text>
        ))}
        <Gloss x={bx + 34} y={by - 2} rx={42} ry={4.6} opacity={0.6} />
      </g>
      {/* giant pencil */}
      <g transform="translate(248 118) rotate(24)">
        <rect x="-13" y="-86" width="26" height="118" rx="5" fill={F(p, "amber")} stroke={OUTLINE} strokeWidth="2.2" />
        <rect x="-13" y="-86" width="9" height="118" fill="#FFFFFF" opacity="0.4" />
        <path d="M-13 32 L0 66 L13 32 Z" fill="#FDE8C8" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
        <path d="M-5.4 52 L0 66 L5.4 52 Z" fill="#1F2937" />
        <rect x="-13" y="-104" width="26" height="20" rx="5" fill={F(p, "pink")} stroke={OUTLINE} strokeWidth="2.2" />
        <rect x="-13" y="-88" width="26" height="8" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="1.6" />
      </g>
      <CheckBadge p={p} x={286} y={166} r={19} />
      <Sparkle x={36} y={42} s={8} fill="#FDE047" />
    </g>
  );
}

function sceneChess(p: string): ReactElement {
  const rows = 4;
  const cols = 8;
  const topY = 146;
  const botY = 200;
  const xAt = (c: number, t: number) => 66 + (c / cols) * 188 + (30 + (c / cols) * 260 - (66 + (c / cols) * 188)) * t;
  const yAt = (t: number) => topY + (botY - topY) * t;
  return (
    <g>
      {/* perspective board */}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const t0 = r / rows;
          const t1 = (r + 1) / rows;
          return (
            <polygon
              key={`${r}-${c}`}
              points={`${xAt(c, t0)},${yAt(t0)} ${xAt(c + 1, t0)},${yAt(t0)} ${xAt(c + 1, t1)},${yAt(t1)} ${xAt(c, t1)},${yAt(t1)}`}
              fill={(r + c) % 2 ? "#7C4A21" : "#FDE8C8"}
              stroke="#451A03"
              strokeWidth="1"
              opacity="0.96"
            />
          );
        })
      )}
      <ChessPiece p={p} kind="pawn" x={52} y={160} s={0.78} scheme="dark" />
      <ChessPiece p={p} kind="pawn" x={272} y={160} s={0.78} scheme="white" />
      <ChessPiece p={p} kind="queen" x={218} y={170} s={1.18} scheme="dark" />
      <ChessPiece p={p} kind="king" x={108} y={174} s={1.28} scheme="white" />
      <ChessPiece p={p} kind="pawn" x={164} y={180} s={0.92} scheme="gold" />
      <Sparkle x={108} y={44} s={11} fill="#FCD34D" />
      <Sparkle x={224} y={52} s={8} fill="#FDE047" />
      <Sparkle x={164} y={86} s={7} />
    </g>
  );
}

function sceneLudo(p: string): ReactElement {
  const homes: [number, number, string][] = [
    [104, 72, "red"],
    [216, 72, "green"],
    [104, 140, "amber"],
    [216, 140, "blue"],
  ];
  return (
    <g>
      {/* diamond board */}
      <polygon points="160,30 268,106 160,190 52,106" fill="#2A0A4A" opacity="0.55" transform="translate(0 6)" />
      <polygon points="160,30 268,106 160,190 52,106" fill={F(p, "white")} stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
      <polygon points="160,44 254,106 160,176 66,106" fill="none" stroke="#CBD5E1" strokeWidth="2.4" />
      {/* cross path */}
      <polygon points="146,44 174,44 174,92 254,92 254,120 174,120 174,176 146,176 146,120 66,120 66,92 146,92" fill="#FEF3C7" opacity="0.9" />
      {homes.map(([x, y, grad]) => (
        <g key={grad}>
          <polygon points={`${x},${y - 27} ${x + 38},${y} ${x},${y + 27} ${x - 38},${y}`} fill={F(p, grad)} stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round" />
          {[[-13, -7], [13, -7], [-13, 8], [13, 8]].map(([dx, dy], i) => (
            <circle key={i} cx={x + dx} cy={y + dy} r="7" fill="#FFFFFF" opacity="0.92" />
          ))}
        </g>
      ))}
      {/* path dots */}
      {[70, 92, 114, 206, 228, 250].map((x) => (
        <circle key={`h${x}`} cx={x} cy="106" r="5.4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
      ))}
      {[58, 76, 136, 154].map((y) => (
        <circle key={`v${y}`} cx="160" cy={y} r="5.4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
      ))}
      {/* centre star */}
      <polygon points="160,86 166,99 180,100 169,109 173,123 160,115 147,123 151,109 140,100 154,99" fill={F(p, "gold")} stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
      <Token p={p} x={92} y={64} s={0.95} grad="red" />
      <Token p={p} x={228} y={64} s={0.95} grad="green" />
      <Token p={p} x={160} y={140} s={1.05} grad="violet" />
      <Dice p={p} x={282} y={160} size={56} rotate={14} value={6} />
      <Dice p={p} x={40} y={168} size={42} rotate={-14} value={3} grad="amber" dot="#451A03" />
      {/* crown */}
      <g transform="translate(46 50) rotate(-12)">
        <path d="M-24 12 L-28 -12 L-11 0 L0 -18 L11 0 L28 -12 L24 12 Z" fill={F(p, "gold")} stroke="#B45309" strokeWidth="2.2" strokeLinejoin="round" />
        {[-28, 0, 28].map((dx, i) => (
          <circle key={dx} cx={dx} cy={i === 1 ? -20 : -14} r="4.6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.6" />
        ))}
        <circle cy="4" r="4.4" fill="#EC4899" />
      </g>
      <Sparkle x={44} y={56} s={8} fill="#FDE047" />
      <Sparkle x={282} y={62} s={9} />
    </g>
  );
}

function sceneCityParking(p: string): ReactElement {
  return (
    <g>
      {/* road + parking bay */}
      <path d="M0 200 L58 142 H262 L320 200 Z" fill="#1E293B" />
      <g stroke="#FFFFFF" strokeWidth="5" opacity="0.92">
        <line x1="66" y1="196" x2="102" y2="148" />
        <line x1="254" y1="196" x2="218" y2="148" />
        <line x1="102" y1="148" x2="218" y2="148" strokeDasharray="14 10" />
      </g>
      {[158, 176].map((y, i) => (
        <rect key={y} x={146 - i * 8} y={y} width={28 + i * 16} height="5.4" rx="2.7" fill="#FDE047" opacity="0.85" />
      ))}
      <ParkingSign p={p} x={36} y={74} s={0.95} />
      {/* barrier */}
      <g transform="translate(282 128)">
        <rect x="-9" y="-6" width="18" height="44" rx="5" fill={F(p, "dark")} stroke={OUTLINE} strokeWidth="1.8" />
        <g transform="rotate(-24)">
          <rect x="-58" y="-16" width="62" height="11" rx="5.5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
          {[-50, -32, -14].map((dx) => (
            <rect key={dx} x={dx} y="-16" width="10" height="11" fill="#EF4444" transform={`skewX(-24)`} />
          ))}
        </g>
        <circle cy="-4" r="6" fill={F(p, "red")} stroke="#FFFFFF" strokeWidth="2.4" />
      </g>
      <CarSide p={p} x={158} y={128} w={218} grad="blue" />
      <Cone p={p} x={48} y={160} s={1.0} />
      <Cone p={p} x={276} y={168} s={0.9} />
      <CheckBadge p={p} x={252} y={62} r={19} />
      <Sparkle x={120} y={52} s={9} fill="#FDE047" />
    </g>
  );
}

function sceneGeneric(p: string): ReactElement {
  return (
    <g>
      <Block p={p} x={62} y={132} size={64} grad="cyan" rotate={-12} />
      <Block p={p} x={260} y={128} size={64} grad="pink" rotate={12} />
      <Bubble p={p} x={84} y={66} r={26} grad="amber" />
      <Bubble p={p} x={242} y={60} r={22} grad="lime" />
      <g transform="translate(160 112)">
        <polygon points="0,-62 17,-21 60,-19 27,8 38,50 0,26 -38,50 -27,8 -60,-19 -17,-21" fill={F(p, "gold")} stroke="#B45309" strokeWidth="3.4" strokeLinejoin="round" />
        <polygon points="0,-62 17,-21 0,-14 -17,-21" fill="#FFFFFF" opacity="0.55" />
        <circle cx="-13" cy="-2" r="5.4" fill="#451A03" />
        <circle cx="13" cy="-2" r="5.4" fill="#451A03" />
        <path d="M-11 12 Q0 21 12 11" fill="none" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
        <Gloss x={-20} y={-34} rx={15} ry={6.4} opacity={0.8} />
      </g>
      <Coin p={p} x={116} y={172} r={16} />
      <Coin p={p} x={208} y={172} r={16} />
      <Sparkle x={160} y={36} s={10} fill="#FDE047" />
    </g>
  );
}

const SCENES: Record<string, (p: string) => ReactElement> = {
  "triple-tile": sceneTripleTile,
  "parking-jam": sceneParkingJam,
  "wool-connect": sceneWoolConnect,
  "sweet-pop": sceneSweetPop,
  "bubble-shooter": sceneBubbleShooter,
  "water-color-sort": sceneWaterSort,
  "neon-snake": sceneNeonSnake,
  "memory-match": sceneMemoryMatch,
  "bubble-pop": sceneBubblePop,
  "reaction-tap": sceneReactionTap,
  "brick-breaker": sceneBrickBreaker,
  "sky-hop": sceneSkyHop,
  "block-blast": sceneBlockBlast,
  "fruit-merge": sceneFruitMerge,
  "sudoku-daily": sceneSudoku,
  "chess-master": sceneChess,
  "ludo-kingdom": sceneLudo,
  "city-parking-3d": sceneCityParking,
};

function fallbackConfig(game: Game): CoverConfig {
  const words = game.title.toUpperCase().split(/\s+/).filter(Boolean);
  const lines = words.length <= 2 ? words : [words.slice(0, -1).join(" "), words[words.length - 1]];
  return {
    lines: lines.length ? lines : ["GAME"],
    sky: [game.gradient[0], game.gradient[1], "#111827"],
    ground: "#111827",
    env: "rays",
    titleColors: ["#FFFFFF", "#FDE047"],
    titlePos: "top",
    ribbon: game.buildPath ? "PLAY NOW!" : "COMING SOON!",
    ribbonBg: "#FACC15",
    ribbonFg: "#713F12",
  };
}

/**
 * Full cover art. Landscape viewBox 320x200; portrait recomposes into
 * 240x320 (title on top, subject centred below, ribbon at the bottom).
 */
export default function GameCoverArt({ game, portrait = false }: { game: Game; portrait?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = `${game.slug}-${uid}`;
  const cfg = CONFIG[game.slug] ?? fallbackConfig(game);
  const scene = (SCENES[game.slug] ?? sceneGeneric)(p);
  const W = portrait ? 240 : 320;
  const H = portrait ? 320 : 200;
  // Scene is designed in 320x200 with the subject centred on x=160.
  // Landscape: nudge down under the title. Portrait: centre-crop the sides
  // and drop the subject below the title block.
  const sceneTransform = portrait ? "translate(-40 88)" : cfg.titlePos === "top" ? "translate(0 10)" : "translate(0 -12)";
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      role="presentation"
    >
      <Defs p={p} cfg={cfg} />
      <Background p={p} cfg={cfg} W={W} H={H} />
      <g transform={sceneTransform}>{scene}</g>
      <rect x="0" y="0" width={W} height={H} fill={F(p, "vignette")} pointerEvents="none" />
      <Sparkle x={W * 0.08} y={H * 0.42} s={7} opacity={0.85} />
      <Sparkle x={W * 0.93} y={H * 0.36} s={6} fill="#FDE047" opacity={0.9} />
      <CoverTitle cfg={cfg} W={W} H={H} portrait={portrait} />
      <Ribbon cfg={cfg} W={W} H={H} portrait={portrait} />
    </svg>
  );
}
