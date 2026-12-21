"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Game } from "@/lib/games";
import { formatPlays, getCategory } from "@/lib/games";
import { track } from "@/lib/analytics";
import { PlayIcon, StarIcon } from "./icons";

function Motif({ motif }: { motif: Game["motif"] }) {
  const common = "absolute inset-0 h-full w-full";
  switch (motif) {
    case "tiles":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {[[45,35,"#FF5A4E"],[85,25,"#FFB81C"],[125,35,"#7ED321"],[65,70,"#22C3EE"],[105,65,"#EC4899"],[85,105,"#F97316"]].map(([x,y,f],i)=>(
            <rect key={i} x={Number(x)} y={Number(y)} width="42" height="42" rx="10" fill={String(f)} opacity="0.92" transform={`rotate(${i%2?8:-8} ${Number(x)+21} ${Number(y)+21})`} />
          ))}
          <circle cx="160" cy="105" r="17" fill="#FFFFFF" opacity="0.9" />
          <path d="M154 96l16 9-16 9z" fill="#6D28D9" />
        </svg>
      );
    case "car":
    case "car2":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          <rect x="35" y="78" width="130" height="34" rx="12" fill="#FFFFFF" opacity="0.95" />
          <path d="M58 78l14-24h52l18 24z" fill="#0B2149" opacity="0.85" />
          <circle cx="62" cy="114" r="14" fill="#061633" /><circle cx="138" cy="114" r="14" fill="#061633" />
          <circle cx="62" cy="114" r="6" fill="#A8B8D8" /><circle cx="138" cy="114" r="6" fill="#A8B8D8" />
          <rect x="20" y="128" width="160" height="6" rx="3" fill="#FFB81C" />
        </svg>
      );
    case "spool":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {[55,100,145].map((x,i)=>(
            <g key={x}>
              <rect x={x-17} y="38" width="34" height="10" rx="4" fill="#FDE68A" />
              <rect x={x-13} y="48" width="26" height="52" rx="8" fill={["#EC4899","#22C3EE","#7ED321"][i]} />
              <rect x={x-17} y="100" width="34" height="10" rx="4" fill="#FDE68A" />
            </g>
          ))}
          <path d="M55 48 C 80 20, 120 20, 145 48" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "candy":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {[[60,55,"#FFFFFF"],[105,45,"#FDE68A"],[140,80,"#A7F3D0"],[80,100,"#BFDBFE"]].map(([x,y,f],i)=>(
            <g key={i}>
              <path d={`M${Number(x)-28} ${y} l-16-12 v24 z`} fill={String(f)} opacity="0.85" />
              <path d={`M${Number(x)+28} ${y} l16-12 v24 z`} fill={String(f)} opacity="0.85" />
              <circle cx={Number(x)} cy={Number(y)} r="24" fill={String(f)} />
              <path d={`M${Number(x)-14} ${Number(y)-14} a20 20 0 0 1 28 28`} fill="none" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      );
    case "bubble":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {[[50,95,26],[88,70,20],[122,92,28],[152,58,18],[70,38,15],[118,32,13]].map(([x,y,r],i)=>(
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill="#FFFFFF" opacity="0.28" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx={x-r/3} cy={y-r/3} r={r/4} fill="#FFFFFF" opacity="0.85" />
            </g>
          ))}
        </svg>
      );
    case "tube":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {[55,100,145].map((x,i)=>(
            <g key={x}>
              <path d={`M${x-16} 28 h32 v78 a16 16 0 0 1 -32 0 z`} fill="#FFFFFF" opacity="0.3" stroke="#FFFFFF" strokeWidth="3" />
              <path d={`M${x-13} ${78-i*14} h26 v28 a13 13 0 0 1 -26 0 z`} fill={["#FF5A4E","#FFB81C","#7ED321"][i]} />
              <path d={`M${x-13} ${58-i*8} h26 v${20+i*6} h-26 z`} fill={["#22C3EE","#EC4899","#A855F7"][i]} opacity="0.9" />
            </g>
          ))}
        </svg>
      );
    case "snake":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          <path d="M30 115 H95 a18 18 0 0 0 0-36 H70 a18 18 0 0 1 0-36 h55" fill="none" stroke="#4ADE80" strokeWidth="17" strokeLinecap="round" />
          <circle cx="132" cy="43" r="13" fill="#22C55E" />
          <circle cx="136" cy="39" r="3" fill="#052e16" />
          <circle cx="165" cy="100" r="11" fill="#FFB81C" />
          <path d="M165 89 q4-9 12-9" fill="none" stroke="#7ED321" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "cards":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {[[42,42],[92,42],[142,42],[67,98],[117,98]].map(([x,y],i)=>(
            <g key={i} transform={`rotate(${i%2?5:-5} ${x} ${y})`}>
              <rect x={x-21} y={y-28} width="42" height="56" rx="8" fill="#FFFFFF" />
              <path d={`M${x} ${y-13} l5 10 11 1.6-8 7.8 1.9 11-9.9-5.2-9.9 5.2 1.9-11-8-7.8 11-1.6z`} fill={["#FF5A4E","#FFB81C","#22C3EE","#7ED321","#EC4899"][i]} />
            </g>
          ))}
        </svg>
      );
    case "target":
    case "bolt":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          <path d="M112 12 L58 86 h34 L82 138 L146 58 h-36 z" fill="#FFB81C" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case "blocks":
    case "grid":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 48 + (i % 4) * 28;
            const y = 32 + Math.floor(i / 4) * 28;
            const fills = ["#22C3EE", "#FFB81C", "#EC4899", "#7ED321", "#FFFFFF", "#F97316"];
            return <rect key={i} x={x} y={y} width="24" height="24" rx="6" fill={fills[i % fills.length]} opacity={i === 5 ? 0.25 : 0.95} />;
          })}
        </svg>
      );
    case "fruit":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          <circle cx="82" cy="88" r="42" fill="#EF4444" />
          <path d="M40 88 a42 42 0 0 0 84 0 z" fill="#16A34A" />
          <circle cx="140" cy="58" r="24" fill="#F97316" />
          <path d="M140 34 q3-12 14-14" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <circle cx="52" cy="42" r="15" fill="#A855F7" />
        </svg>
      );
    case "chess":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          <path d="M100 22 l10 16 h-20 z M82 44 h36 l-5 34 h-26 z M74 84 h52 v14 H74 z M66 104 h68 v16 H66 z" fill="#F8FAFC" />
          <circle cx="100" cy="16" r="7" fill="#FFB81C" />
        </svg>
      );
    case "dice":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          <g transform="rotate(-10 75 75)">
            <rect x="38" y="38" width="74" height="74" rx="16" fill="#FFFFFF" />
            {[[58,58],[92,58],[75,75],[58,92],[92,92]].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r="8" fill="#DC2626" />))}
          </g>
          <g transform="rotate(12 145 92)">
            <rect x="116" y="63" width="58" height="58" rx="14" fill="#FFB81C" />
            {[[133,80],[157,104]].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r="7" fill="#061633" />))}
          </g>
        </svg>
      );
    default:
      return null;
  }
}

export function GameCover({ game, large = false }: { game: Game; large?: boolean }) {
  return (
    <div
      className={`relative w-full overflow-hidden ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}
      style={{ background: `linear-gradient(135deg, ${game.gradient[0]}, ${game.gradient[1]})` }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(circle at 25% 20%, rgba(255,255,255,0.55), transparent 42%), radial-gradient(circle at 85% 90%, rgba(0,0,0,0.45), transparent 45%)" }} />
      <Motif motif={game.motif} />
      {!game.buildPath && (
        <span className="absolute left-2 top-2 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gold backdrop-blur">
          Coming soon
        </span>
      )}
      {game.isNew && (
        <span className="absolute right-2 top-2 rounded-full bg-lime2 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-ink">
          New
        </span>
      )}
    </div>
  );
}

export default function GameCard({ game }: { game: Game }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const seen = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !seen.current) {
          seen.current = true;
          track("game_card_impression", { slug: game.slug });
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [game.slug]);

  const category = getCategory(game.category);

  return (
    <Link
      ref={ref}
      href={`/game/${game.slug}`}
      onClick={() => track("game_card_click", { slug: game.slug })}
      className="group block overflow-hidden rounded-2xl bg-surface shadow-card ring-1 ring-white/10 transition duration-200 hover:-translate-y-1 hover:ring-cyan2/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan2"
    >
      <div className="relative">
        <GameCover game={game} />
        <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition group-hover:bg-ink/35 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan2 text-white shadow-glow">
            <PlayIcon className="ml-1 h-7 w-7" />
          </span>
        </span>
      </div>
      <div className="p-3">
        <h3 className="truncate font-heading text-[15px] font-extrabold text-white">{game.title}</h3>
        <div className="mt-1 flex items-center justify-between text-xs text-muted">
          <span className="flex items-center gap-1 font-semibold text-gold">
            <StarIcon className="h-3.5 w-3.5" /> {game.rating.toFixed(1)}
          </span>
          <span>{formatPlays(game.plays)} plays</span>
          <span className="hidden capitalize sm:inline">{category?.name ?? game.category}</span>
        </div>
      </div>
    </Link>
  );
}
