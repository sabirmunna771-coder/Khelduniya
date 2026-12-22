"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Game } from "@/lib/games";
import { games as allGames } from "@/lib/games";
import { getRecent } from "@/lib/storage";
import { track } from "@/lib/analytics";
import { GameCover } from "./GameCard";
import { ChevronIcon, PlayIcon, StarIcon } from "./icons";

/** Thumbnail-first tile: cover fills the tile, title + play reveal on hover. */
export function GameTile({
  game,
  className = "",
  portrait = false
}: {
  game: Game;
  className?: string;
  portrait?: boolean;
}) {
  return (
    <Link
      href={`/game/${game.slug}`}
      onClick={() => track("game_card_click", { slug: game.slug, source: "home_rail" })}
      aria-label={`${game.title}${game.buildPath ? "" : " (coming soon)"}`}
      className={`group relative block shrink-0 snap-start overflow-hidden rounded-xl bg-[#151515] ring-1 ring-white/10 transition duration-300 hover:z-10 hover:scale-[1.04] hover:ring-2 hover:ring-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan2 motion-reduce:transition-none motion-reduce:hover:scale-100 ${className}`}
    >
      <span className="absolute inset-0 [&>div]:h-full">
        <GameCover game={game} />
      </span>
      <span
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-2.5 pb-2 pt-8 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        <span className="min-w-0">
          <span className={`block truncate font-heading font-extrabold text-white ${portrait ? "text-base" : "text-[13px]"}`}>
            {game.title}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-bold text-gold">
            <StarIcon className="h-3 w-3" /> {game.rating.toFixed(1)}
            <span className="font-semibold text-white/70">
              {game.buildPath ? "Play now" : "Coming soon"}
            </span>
          </span>
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-lg">
          <PlayIcon className="ml-0.5 h-4 w-4" />
        </span>
      </span>
      {/* Always-visible title on touch screens (no hover there) */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2.5 pb-1.5 pt-6 lg:hidden" aria-hidden="true">
        <span className="block truncate text-[11px] font-extrabold text-white">{game.title}</span>
      </span>
    </Link>
  );
}

export interface RailProps {
  title: string;
  href: string;
  games: Game[];
  subtitle?: string;
  /** Tinted header band (collection rails), e.g. a gradient class string. */
  tint?: string;
  portrait?: boolean;
}

/** Horizontal scroll rail with peek + desktop arrows, CrazyGames-style. */
export function GameRail({ title, href, games, subtitle, tint, portrait = false }: RailProps) {
  const scroller = useRef<HTMLDivElement>(null);
  if (games.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section className="mt-7" aria-label={title}>
      <div className={tint ? `rounded-t-2xl px-3 pb-1 pt-2.5 sm:px-4 ${tint}` : "px-0.5"}>
        <div className="flex items-center justify-between gap-3">
          <Link href={href} className="group/title flex min-w-0 items-center gap-1">
            <h2 className="truncate font-heading text-[17px] font-black tracking-tight text-white sm:text-lg">
              {title}
            </h2>
            <ChevronIcon className="h-4 w-4 shrink-0 text-white/80 transition group-hover/title:translate-x-0.5" />
          </Link>
          <div className="hidden shrink-0 gap-1.5 lg:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={`Scroll ${title} left`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/25"
            >
              <ChevronIcon dir="left" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={`Scroll ${title} right`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/25"
            >
              <ChevronIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
        {subtitle ? <p className="pb-1 text-xs font-medium text-white/70">{subtitle}</p> : null}
      </div>
      <div
        ref={scroller}
        className={`rail-scroll flex snap-x gap-2 overflow-x-auto scroll-smooth pb-1 ${tint ? "rounded-b-2xl px-3 pb-3 pt-2 sm:px-4" : ""}`}
        style={tint ? { background: "rgba(255,255,255,0.035)" } : undefined}
      >
        {games.map((g) => (
          <GameTile
            key={g.slug}
            game={g}
            portrait={portrait}
            className={
              portrait
                ? "aspect-[3/4.4] w-[38vw] max-w-[190px] sm:w-[170px] lg:w-[185px]"
                : "aspect-[16/10] w-[62vw] max-w-[300px] sm:w-[240px] lg:w-[262px]"
            }
          />
        ))}
        <Link
          href={href}
          className={`flex shrink-0 snap-start items-center justify-center rounded-xl bg-white/[0.06] font-heading text-sm font-extrabold text-white ring-1 ring-white/10 transition hover:bg-white/[0.14] ${
            portrait ? "aspect-[3/4.4] w-[30vw] max-w-[140px]" : "aspect-[16/10] w-[34vw] max-w-[160px]"
          }`}
        >
          Show more
          <ChevronIcon className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/** Continue Playing: recent games from this device, owner games as starter. */
export function ContinuePlaying({ fallback }: { fallback: Game[] }) {
  const [recent, setRecent] = useState<Game[] | null>(null);

  useEffect(() => {
    const slugs = getRecent();
    const found = slugs
      .map((slug) => allGames.find((g) => g.slug === slug))
      .filter((g): g is Game => Boolean(g));
    setRecent(found);
  }, []);

  const list = recent && recent.length > 0 ? recent : fallback;
  return (
    <section className="mt-4" aria-label="Continue playing">
      <Link href="/recent" className="group/title flex items-center gap-1 px-0.5">
        <h2 className="font-heading text-[17px] font-black tracking-tight text-white sm:text-lg">
          Continue playing
        </h2>
        <ChevronIcon className="h-4 w-4 text-white/80 transition group-hover/title:translate-x-0.5" />
      </Link>
      <div className="rail-scroll mt-2 flex snap-x gap-2 overflow-x-auto pb-1">
        {list.map((g) => (
          <GameTile key={g.slug} game={g} className="aspect-[16/10] w-[44vw] max-w-[210px] sm:w-[190px]" />
        ))}
      </div>
    </section>
  );
}
