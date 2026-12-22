"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Game } from "@/lib/games";
import { formatPlays, getCategory } from "@/lib/games";
import { track } from "@/lib/analytics";
import { PlayIcon, StarIcon } from "./icons";

/**
 * Cover art ships as static SVG files in /public/covers (generated from
 * GameCoverArt.tsx, kept in repo as the source). Referencing them as
 * images keeps home HTML small and lets the browser cache each cover
 * across the many rails that reuse it.
 */
const PORTRAIT_COVERS = new Set([
  "bubble-pop",
  "bubble-shooter",
  "memory-match",
  "neon-snake",
  "parking-jam",
  "sweet-pop",
  "triple-tile",
  "water-color-sort",
  "wool-connect"
]);

/**
 * Rich SVG key-art cover (see GameCoverArt): busy colourful scene with the
 * game title in chunky type on the art, like a CrazyGames thumbnail.
 * Default aspect 16/10, `large` 16/9, `portrait` 3/4 (Originals rail).
 * Badges stay tiny in the corner so the art does the talking.
 */
export function GameCover({
  game,
  large = false,
  hideBadges = false,
  portrait = false,
}: {
  game: Game;
  large?: boolean;
  hideBadges?: boolean;
  portrait?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden ${portrait ? "aspect-[3/4]" : large ? "aspect-[16/9]" : "aspect-[16/10]"}`}
      style={{ background: `linear-gradient(140deg, ${game.gradient[0]} 0%, ${game.gradient[1]} 100%)` }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 transition duration-500 ease-out group-hover:scale-[1.07] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/covers/${game.slug}${portrait && PORTRAIT_COVERS.has(game.slug) ? "-portrait" : ""}.svg`}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>
      {/* diagonal sheen that sweeps across the cover on hover */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2/3 -translate-x-[160%] -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[240%] motion-reduce:hidden" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_0_rgba(255,255,255,0.4),inset_0_-14px_24px_rgba(2,8,26,0.35)] ring-1 ring-inset ring-white/25" />
      {hideBadges ? null : game.buildPath ? (
        <span
          className="absolute left-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_1px_4px_rgba(2,8,26,0.6)] ring-2 ring-white/85"
          title="Playable now"
        />
      ) : (
        <span className="absolute left-1.5 top-1.5 rounded-full bg-black/65 px-1.5 py-px text-[8px] font-extrabold uppercase tracking-wide text-gold ring-1 ring-gold/60 backdrop-blur">
          Coming soon
        </span>
      )}
      {!hideBadges && game.isNew && (
        <span className="absolute right-1.5 top-1.5 rounded-full bg-lime-400 px-1.5 py-px text-[8px] font-black uppercase tracking-wide text-emerald-950 shadow-[0_1px_4px_rgba(2,8,26,0.55)] ring-1 ring-white/70">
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
