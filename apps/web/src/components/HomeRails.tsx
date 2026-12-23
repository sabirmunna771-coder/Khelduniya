"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Game } from "@/lib/games";
import { games as allGames } from "@/lib/games";
import { getRecent } from "@/lib/storage";
import { track } from "@/lib/analytics";
import { GameCover } from "./GameCard";
import { PreviewVideo, useHoverPreview } from "./HoverPreview";
import { ChevronIcon, PlayIcon, StarIcon } from "./icons";

/**
 * Thumbnail-first tile: cover art (with title baked in) fills the tile.
 * No title strip below and no always-visible mobile title - hover/focus
 * reveals a play button + rating only.
 */
export function GameTile({
  game,
  className = "",
  portrait = false
}: {
  game: Game;
  className?: string;
  portrait?: boolean;
}) {
  const preview = useHoverPreview(game);
  return (
    <Link
      href={`/game/${game.slug}`}
      onClick={() => track("game_card_click", { slug: game.slug, source: "home_rail" })}
      {...preview.hoverProps}
      aria-label={`${game.title}${game.buildPath ? "" : " (coming soon)"}`}
      className={`group relative block shrink-0 snap-start overflow-hidden rounded-lg bg-[#17171d] ring-1 ring-white/5 transition duration-200 hover:z-10 hover:scale-[1.03] hover:ring-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 motion-reduce:transition-none motion-reduce:hover:scale-100 ${className}`}
    >
      <span className="absolute inset-0 [&>div]:h-full">
        <GameCover game={game} portrait={portrait} />
      </span>
      <PreviewVideo game={game} videoRef={preview.videoRef} active={preview.active} />
      <span
        className="pointer-events-none absolute inset-0 flex bg-transparent opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        <span className="absolute bottom-0 left-0 right-0 flex items-center gap-2 bg-black/75 px-2.5 py-1.5 text-left"><span className="min-w-0 flex-1 truncate text-[13px] font-bold text-white">{game.title}</span><span className="flex items-center gap-1 text-[11px] font-bold text-amber-400"><StarIcon className="h-3 w-3" />{game.rating.toFixed(1)}</span></span><span className="absolute bottom-9 left-2.5 hidden left-2.5 flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[11px] font-bold text-amber-400">
          <StarIcon className="h-3 w-3" /> {game.rating.toFixed(1)}
          <span className="font-semibold text-white/85">
            {game.buildPath ? "Play now" : "Coming soon"}
          </span>
        </span>
      </span>
    </Link>
  );
}

export interface RailProps {
  title: string;
  href: string;
  games: Game[];
  subtitle?: string;
  /** Tinted collection band classes wrapping header + rail. */
  tint?: string;
  /** Icon chip shown before the title (collection bands). */
  icon?: ReactNode;
  portrait?: boolean;
}

function RailTitle({ title, href, subtitle, icon }: Pick<RailProps, "title" | "href" | "subtitle" | "icon">) {
  return (
    <div className="min-w-0">
      <Link href={href} className="group/title inline-flex max-w-full items-center gap-1.5">
        {icon}
        <h2 className="truncate text-[17px] font-bold leading-tight text-white">
          {title}
        </h2>
        <ChevronIcon className="h-4 w-4 shrink-0 text-white/70 transition group-hover/title:translate-x-0.5" />
      </Link>
      {subtitle ? <p className="truncate text-xs font-medium text-white/55">{subtitle}</p> : null}
    </div>
  );
}

/** Horizontal scroll rail: ~6 landscape tiles + peek on desktop, 2.3 on mobile. */
export function GameRail({ title, href, games, subtitle, tint, icon, portrait = false }: RailProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const syncArrows = () => {
    const el = scroller.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    syncArrows();
    window.addEventListener("resize", syncArrows);
    return () => window.removeEventListener("resize", syncArrows);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [games.length]);

  if (games.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white opacity-0 ring-1 ring-white/10 transition hover:bg-black/90 focus:opacity-100 group-hover/rail:opacity-100 lg:flex";

  const rail = (
    <div className="group/rail relative">
      <div
        ref={scroller}
        onScroll={syncArrows}
        className="rail-scroll flex snap-x gap-2 overflow-x-auto scroll-smooth py-1"
      >
        {games.map((g, i) => (
          <GameTile
            key={`${g.slug}-${i}`}
            game={g}
            portrait={portrait}
            className={
              portrait
                ? "aspect-[3/4] w-[34vw] max-w-[150px] sm:w-[160px] sm:max-w-none lg:w-[180px]"
                : "aspect-[16/9] w-[44vw] max-w-[210px] sm:w-[200px] sm:max-w-none lg:w-[206px] xl:w-[216px]"
            }
          />
        ))}
        <Link
          href={href}
          className={`flex shrink-0 snap-start flex-col items-center justify-center gap-1 rounded-lg bg-[#1c1c22] text-[13px] font-semibold text-white/75 ring-1 ring-white/[0.06] transition hover:bg-[#23232b] hover:text-white ${
            portrait ? "aspect-[3/4] w-[28vw] max-w-[120px] sm:w-[130px]" : "aspect-[16/9] w-[30vw] max-w-[130px] sm:w-[130px]"
          }`}
        >
          Show more
          <ChevronIcon className="h-4 w-4" />
        </Link>
      </div>
      {canLeft && (
        <button type="button" onClick={() => scrollBy(-1)} aria-label={`Scroll ${title} left`} className={`${arrow} left-1`}>
          <ChevronIcon dir="left" className="h-5 w-5" />
        </button>
      )}
      {canRight && (
        <button type="button" onClick={() => scrollBy(1)} aria-label={`Scroll ${title} right`} className={`${arrow} right-1`}>
          <ChevronIcon className="h-5 w-5" />
        </button>
      )}
    </div>
  );

  if (tint) {
    return (
      <section className="mt-6" aria-label={title}>
        <div className={`-mx-3 px-3 pb-2.5 pt-3 ${tint}`}>
          <RailTitle title={title} href={href} subtitle={subtitle} icon={icon} />
          <div className="mt-1.5">{rail}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-6" aria-label={title}>
      <RailTitle title={title} href={href} subtitle={subtitle} icon={icon} />
      <div className="mt-1.5">{rail}</div>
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

  const list = recent && recent.length > 0 ? recent : [];
  if (list.length === 0) return null;
  return (
    <section className="mt-1" aria-label="Continue playing">
      <RailTitle title="Continue playing" href="/recent" />
      <div className="rail-scroll mt-1.5 flex snap-x gap-2 overflow-x-auto py-1">
        {list.map((g, i) => (
          <GameTile
            key={`${g.slug}-${i}`}
            game={g}
            className="aspect-[16/9] w-[44vw] max-w-[210px] sm:w-[200px] sm:max-w-none lg:w-[206px] xl:w-[216px]"
          />
        ))}
      </div>
    </section>
  );
}
