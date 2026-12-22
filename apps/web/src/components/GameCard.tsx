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
          <path d="M100 14 v16 M92 22 h16" stroke="#FFB81C" strokeWidth="6" strokeLinecap="round" />
          <path d="M84 38 a16 12 0 0 1 32 0 l-4 10 H88 z" fill="#F8FAFC" />
          <path d="M88 52 h24 l5 30 H83 z" fill="#E2E8F0" />
          <rect x="76" y="86" width="48" height="12" rx="5" fill="#F8FAFC" />
          <rect x="66" y="104" width="68" height="15" rx="6" fill="#CBD5E1" />
          <circle cx="52" cy="112" r="10" fill="#FFB81C" opacity="0.9" />
          <circle cx="150" cy="112" r="10" fill="#22C3EE" opacity="0.9" />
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
    case "brick":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          {[[34,26,"#FF5A4E"],[76,26,"#FFB81C"],[118,26,"#22C3EE"],[55,50,"#7ED321"],[97,50,"#EC4899"],[139,50,"#A855F7"],[76,74,"#F97316"],[118,74,"#FFFFFF"]].map(([x,y,f],i)=>(
            <rect key={i} x={Number(x)} y={Number(y)} width="38" height="18" rx="6" fill={String(f)} opacity="0.95" />
          ))}
          <circle cx="104" cy="106" r="9" fill="#FFFFFF" />
          <rect x="62" y="122" width="76" height="13" rx="6.5" fill="#FFB81C" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );
    case "hop":
      return (
        <svg className={common} viewBox="0 0 200 150" aria-hidden="true">
          <ellipse cx="46" cy="34" rx="26" ry="11" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="158" cy="24" rx="30" ry="12" fill="#FFFFFF" opacity="0.7" />
          {[[28,118,58],[82,92,58],[128,64,58]].map(([x,y,w],i)=>(
            <g key={i}>
              <rect x={x} y={y} width={w} height="14" rx="7" fill="#65A30D" />
              <rect x={x} y={y} width={w} height="6" rx="3" fill="#A3E635" />
            </g>
          ))}
          <circle cx="112" cy="70" r="15" fill="#FFB81C" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="107" cy="66" r="2.6" fill="#061633" />
          <circle cx="117" cy="66" r="2.6" fill="#061633" />
          <path d="M106 74 q6 5 12 0" fill="none" stroke="#061633" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M52 104 q26-26 46-24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 9" />
        </svg>
      );
    default:
      return null;
  }
}

export function GameCover({ game, large = false, hideBadges = false }: { game: Game; large?: boolean; hideBadges?: boolean }) {
  return (
    <div
      className={`relative w-full overflow-hidden ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}
      style={{ background: `linear-gradient(140deg, ${game.gradient[0]} 0%, ${game.gradient[1]} 100%)` }}
      aria-hidden="true"
    >
      {/* layered scene: glows, dot pattern, horizon, vignette */}
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 22% 14%, rgba(255,255,255,0.6), transparent 44%), radial-gradient(circle at 88% 92%, rgba(2,8,26,0.55), transparent 52%), radial-gradient(circle at 78% 8%, rgba(255,255,255,0.28), transparent 34%)" }} />
      <div className="absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1.2px, transparent 1.3px)", backgroundSize: "17px 17px" }} />
      <div className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-white/15 blur-xl" />
      <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-black/25 blur-2xl" />
      <svg className="absolute inset-x-0 bottom-0 h-1/3 w-full" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 38 Q 50 18 100 32 T 200 26 V60 H0 Z" fill="rgba(4,15,39,0.34)" />
        <path d="M0 48 Q 60 32 120 44 T 200 40 V60 H0 Z" fill="rgba(4,15,39,0.42)" />
      </svg>
      <div className="absolute inset-0 transition duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.09] group-hover:-rotate-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0" style={{ filter: "drop-shadow(0 18px 16px rgba(2,8,26,0.55)) drop-shadow(0 4px 0 rgba(2,8,26,0.35))" }}>
        <Motif motif={game.motif} />
      </div>
      {/* clay-gloss: top light, deep bottom shade, inner frame shadow */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.34), rgba(255,255,255,0.05) 30%, transparent 52%, rgba(4,15,39,0.52) 100%)" }} />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_0_rgba(255,255,255,0.55),inset_0_-18px_28px_rgba(2,8,26,0.55),inset_14px_0_28px_rgba(2,8,26,0.28),inset_-14px_0_28px_rgba(2,8,26,0.28)] ring-1 ring-inset ring-white/25" />
      {/* diagonal sheen that sweeps across the cover on hover */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2/3 -translate-x-[160%] -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[240%] motion-reduce:hidden" />
      <div className="pointer-events-none absolute left-[12%] top-[7%] h-[26%] w-[46%] rounded-full bg-white/35 blur-md" />
      {hideBadges ? null : game.buildPath ? (
        <span className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-emerald-200 via-emerald-400 to-emerald-500 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-emerald-950 shadow-[0_3px_0_rgba(6,60,28,0.9),0_10px_18px_rgba(2,8,26,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-white/60 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-900" />
          Playable
        </span>
      ) : (
        <span className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-white/25 via-black/55 to-black/75 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-gold shadow-[0_3px_0_rgba(2,8,26,0.9),0_10px_18px_rgba(2,8,26,0.5),inset_0_1px_0_rgba(255,255,255,0.55)] ring-1 ring-gold/60 backdrop-blur">
          Coming soon
        </span>
      )}
      {!hideBadges && game.isNew && (
        <span className="absolute right-2 top-2 rounded-full bg-gradient-to-b from-lime-100 via-lime2 to-emerald-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-emerald-950 shadow-[0_3px_0_rgba(6,60,28,0.9),0_10px_18px_rgba(2,8,26,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-white/60">
          New
        </span>
      )}
    </div>
  );
}

export default function GameCard({ game, index = 0 }: { game: Game; index?: number }) {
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
      style={{ animationDelay: `${Math.min(index, 11) * 55}ms` }}
      className="card-3d animate-rise group relative block rounded-[1.35rem] ring-1 ring-white/20 hover:ring-cyan2/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan2"
    >
      {/* floor shadow stays grounded while the card lifts */}
      <span className="card-floor" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-x-3 top-0 z-20 h-[3px] rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent" />
      {/* visible side + bottom faces of the slab */}
      <span className="pointer-events-none absolute bottom-2 right-0 top-2 z-20 w-[6px] rounded-r-[1.35rem] bg-gradient-to-b from-[#1b3a78] via-[#0d2450] to-[#050f28]" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-x-2 bottom-0 z-20 h-[7px] rounded-b-[1.35rem] bg-gradient-to-b from-[#122c5e] to-[#030a1e]" aria-hidden="true" />
      <span className="shine-sweep z-20" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-0 z-10 rounded-[1.35rem] shadow-[inset_0_2px_0_rgba(255,255,255,0.45),inset_0_-16px_26px_rgba(2,8,26,0.4)]" />
      <div className="relative overflow-hidden rounded-t-[1.35rem]">
        <GameCover game={game} />
        <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="btn-gold relative flex h-16 w-16 scale-75 items-center justify-center overflow-hidden rounded-full shadow-[0_8px_0_rgba(122,77,8,0.98),0_9px_0_rgba(69,26,3,0.9),0_24px_40px_rgba(2,8,26,0.65),inset_0_3px_0_rgba(255,255,255,0.95),inset_0_-9px_14px_rgba(146,90,4,0.6)] ring-2 ring-white/80 transition duration-300 group-hover:scale-110 motion-reduce:transition-none">
            <span className="pointer-events-none absolute left-[16%] top-[8%] h-[34%] w-[52%] rounded-full bg-white/70 blur-[3px]" />
            <PlayIcon className="relative ml-1 h-8 w-8 drop-shadow-[0_2px_0_rgba(58,36,3,0.55)]" />
          </span>
        </span>
      </div>
      <div className="relative rounded-b-[1.35rem] bg-gradient-to-b from-[#16336e]/90 via-[#0b2149]/95 to-[#050f28] p-3 pb-4 shadow-[inset_0_2px_0_rgba(255,255,255,0.3),inset_0_-10px_18px_rgba(1,5,18,0.55)] sm:p-3.5 sm:pb-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate font-heading text-[15px] font-extrabold leading-snug text-white [text-shadow:0_2px_0_rgba(2,8,26,0.9),0_4px_10px_rgba(2,8,26,0.6)] transition group-hover:text-cyan-200">
            {game.title}
          </h3>
          <span className="mt-0.5 hidden shrink-0 rounded-full bg-gradient-to-b from-white/[0.18] to-white/[0.04] px-2 py-0.5 text-[10px] font-bold capitalize text-muted shadow-[0_2px_0_rgba(2,8,26,0.8),inset_0_1px_0_rgba(255,255,255,0.4)] ring-1 ring-white/15 2xl:inline">
            {category?.name ?? game.category}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-3 text-xs text-muted">
          <span className="flex items-center gap-1 font-extrabold text-gold">
            <StarIcon className="h-3.5 w-3.5" /> {game.rating.toFixed(1)}
            <span className="font-medium text-muted/80">({game.ratingCount.toLocaleString()})</span>
          </span>
          <span className="flex items-center gap-1 font-semibold">
            <PlayIcon className="h-3 w-3 text-cyan2" /> {formatPlays(game.plays)}
          </span>
        </div>
        <p className="mt-1 truncate text-[11px] font-semibold text-muted/85">
          by <span className="font-bold text-blue-100/90">{game.developer}</span>
        </p>
      </div>
    </Link>
  );
}
