"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Game } from "@/lib/games";
import { formatPlays, getCategory } from "@/lib/games";
import { track } from "@/lib/analytics";
import { PlayIcon, StarIcon } from "./icons";
import { PreviewVideo, useHoverPreview } from "./HoverPreview";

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
 * Flat thumbnail: colourful cover art with the game title on the art,
 * like a CrazyGames tile. The chrome around it stays flat charcoal.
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
      className={`relative w-full overflow-hidden bg-[#1c1c22] ${portrait ? "aspect-[3/4]" : large ? "aspect-[16/9]" : "aspect-[16/9]"}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 transition duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/covers/${game.slug}${portrait && PORTRAIT_COVERS.has(game.slug) ? "-portrait" : ""}.svg`}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={{ filter: `saturate(${1 + ((game.slug.charCodeAt(0) + game.slug.length) % 5) * 0.06}) contrast(1.04)` }}
          draggable={false}
        />
      </div>
      {hideBadges ? null : game.buildPath ? (
        <span
          className="absolute left-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-black/40"
          title="Playable now"
        />
      ) : (
        <span className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 py-px text-[8px] font-bold uppercase tracking-wide text-amber-400">
          Coming soon
        </span>
      )}
      {!hideBadges && game.isNew && (
        <span className="absolute right-1.5 top-1.5 rounded bg-[#84e33d] px-1.5 py-px text-[8px] font-bold uppercase tracking-wide text-[#14260a]">
          New
        </span>
      )}
    </div>
  );
}

export default function GameCard({ game }: { game: Game; index?: number }) {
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
  const preview = useHoverPreview(game);

  return (
    <Link
      ref={ref}
      href={`/game/${game.slug}`}
      onClick={() => track("game_card_click", { slug: game.slug })}
      {...preview.hoverProps}
      aria-label={`${game.title}${game.buildPath ? "" : " (coming soon)"}`}
      className="group relative block overflow-hidden rounded-lg bg-[#17171d] ring-1 ring-white/5 transition duration-200 hover:z-10 hover:scale-[1.03] hover:ring-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
    >
      <GameCover game={game} />
      <PreviewVideo game={game} videoRef={preview.videoRef} active={preview.active} />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 bg-black/75 px-2.5 py-1.5 opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="min-w-0 flex-1 truncate text-[13px] font-bold text-white">{game.title}</span>
        <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-amber-400">
          <StarIcon className="h-3 w-3" /> {game.rating.toFixed(1)}
        </span>
        <span className="hidden shrink-0 text-[11px] font-semibold text-white/70 sm:inline">{formatPlays(game.plays)} plays</span>
      </span>
      <span className="sr-only">{category?.name ?? game.category} game by {game.developer}</span>
    </Link>
  );
}
