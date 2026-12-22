import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/lib/brand";
import { allTags, categories, games, gamesByCategory, gamesByTag, type Game } from "@/lib/games";
import { ContinuePlaying, GameRail, GameTile } from "@/components/HomeRails";
import {
  BoltIcon, BrainIcon, ChartIcon, ChevronIcon, ClockIcon, CrownIcon, GamepadIcon,
  LeafIcon, PlayIcon, SmileIcon, TrophyIcon, UsersIcon
} from "@/components/icons";

const bySlug = (slug: string) => games.find((g) => g.slug === slug);
const pick = (slugs: string[]): Game[] =>
  slugs.map(bySlug).filter((g): g is Game => Boolean(g));

/** Pad a rail to full width by reusing covers in a rotated order. */
function fill(list: Game[], count = 10, offset = 0): Game[] {
  const out = [...list];
  const rotated = [...games.slice(offset % games.length), ...games.slice(0, offset % games.length)];
  for (const g of rotated) {
    if (out.length >= count) break;
    if (!out.some((x) => x.slug === g.slug)) out.push(g);
  }
  let i = 0;
  while (out.length < count && rotated.length > 0) out.push(rotated[i++ % rotated.length]);
  return out.slice(0, count);
}

const ownerSlugs = [
  "triple-tile",
  "parking-jam",
  "wool-connect",
  "sweet-pop",
  "bubble-shooter",
  "water-color-sort"
];

function chip(icon: ReactNode, classes: string) {
  return (
    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white ${classes}`}>
      {icon}
    </span>
  );
}

export default function HomePage() {
  const playable = games.filter((g) => g.buildPath);
  const originals = pick(ownerSlugs);
  const byPlays = [...games].sort((a, b) => b.plays - a.plays);
  const byRating = [...games].sort((a, b) => b.rating - a.rating || b.plays - a.plays);
  const newest = [...games].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  // Top Picks mosaic: big 2x2, four small 1x1, wide 2x2, 7th tile peeking.
  const mosaic = pick([
    "triple-tile", "parking-jam", "sweet-pop", "wool-connect",
    "bubble-pop", "bubble-shooter", "water-color-sort"
  ]);

  const collections = [
    {
      title: "Train your brain",
      subtitle: "Puzzles and challenges that keep you thinking",
      href: "/games/puzzle",
      tint: "bg-teal-950/50",
      icon: chip(<BrainIcon className="h-4 w-4" />, "bg-teal-600"),
      games: fill(pick(["triple-tile", "water-color-sort", "memory-match", "sudoku-daily", "block-blast", "parking-jam", "chess-master"]), 10, 2)
    },
    {
      title: "Adrenaline rush",
      subtitle: "Buckle up. Pure action, reflexes and adrenaline",
      href: "/trending",
      tint: "bg-rose-950/50",
      icon: chip(<BoltIcon className="h-4 w-4" />, "bg-rose-600"),
      games: fill(pick(["neon-snake", "sky-hop", "brick-breaker", "reaction-tap", "bubble-shooter", "city-parking-3d"]), 10, 5)
    },
    {
      title: "With friends",
      subtitle: "Family favourites and games that are better together",
      href: "/games/board",
      tint: "bg-sky-950/50",
      icon: chip(<UsersIcon className="h-4 w-4" />, "bg-sky-600"),
      games: fill(pick(["ludo-kingdom", "memory-match", "chess-master", "bubble-pop", "sweet-pop", "fruit-merge"]), 10, 8)
    },
    {
      title: "5-minute fun",
      subtitle: "Quick games made for your next break",
      href: "/playable",
      tint: "bg-amber-950/50",
      icon: chip(<ClockIcon className="h-4 w-4" />, "bg-amber-500"),
      games: fill(pick(["bubble-pop", "reaction-tap", "sky-hop", "sweet-pop", "neon-snake", "brick-breaker"]), 10, 3)
    },
    {
      title: "Silly fun",
      subtitle: "Light, goofy and impossible to take seriously",
      href: "/games/casual",
      tint: "bg-fuchsia-950/50",
      icon: chip(<SmileIcon className="h-4 w-4" />, "bg-fuchsia-600"),
      games: fill(pick(["fruit-merge", "bubble-pop", "wool-connect", "sweet-pop", "sky-hop", "water-color-sort"]), 10, 11)
    },
    {
      title: "Timeless classics",
      subtitle: "Great games everyone grew up with",
      href: "/games/board",
      tint: "bg-violet-950/50",
      icon: chip(<CrownIcon className="h-4 w-4" />, "bg-violet-600"),
      games: fill(pick(["chess-master", "ludo-kingdom", "sudoku-daily", "memory-match", "brick-breaker", "neon-snake", "bubble-shooter"]), 10, 6)
    },
    {
      title: "Just relax",
      subtitle: "Sit back and enjoy the moments where everything clicks",
      href: "/games/casual",
      tint: "bg-emerald-950/50",
      icon: chip(<LeafIcon className="h-4 w-4" />, "bg-emerald-600"),
      games: fill(pick(["wool-connect", "water-color-sort", "fruit-merge", "sweet-pop", "triple-tile", "bubble-pop"]), 10, 1)
    },
    {
      title: "Deep progress",
      subtitle: "Long games where every level builds on the last",
      href: "/popular",
      tint: "bg-indigo-950/50",
      icon: chip(<ChartIcon className="h-4 w-4" />, "bg-indigo-600"),
      games: fill(pick(["chess-master", "sudoku-daily", "block-blast", "triple-tile", "parking-jam", "ludo-kingdom"]), 10, 9)
    }
  ];

  const tagRails = [
    { tag: "match-3", title: "Match-3 games" },
    { tag: "classic", title: "Classic games" },
    { tag: "reflex", title: "Reflex games" },
    { tag: "relaxing", title: "Relaxing games" }
  ];

  const footerChips: { href: string; label: string }[] = [
    ...categories.map((c) => ({ href: `/games/${c.slug}`, label: `${c.name} games` })),
    ...allTags().slice(0, 18).map((t) => ({
      href: `/tag/${t}`,
      label: `${t.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase())} games`
    })),
    { href: "/playable", label: "Playable now" },
    { href: "/trending", label: "Trending games" },
    { href: "/new", label: "New games" },
    { href: "/popular", label: "Popular games" },
    { href: "/games", label: "All games" },
    { href: "/categories", label: "All categories" },
    { href: "/favorites", label: "Your favorites" },
    { href: "/recent", label: "Recently played" },
    { href: "/developer", label: "Developer portal" },
    { href: "/developer/submit", label: "Submit your game" },
    { href: "/about", label: "About us" }
  ];

  return (
    <div className="pb-2">
      <h1 className="sr-only">{brand.name} - free online games, no download</h1>

      <ContinuePlaying fallback={fill(originals, 8, 4)} />

      {/* Promo strip */}
      <Link
        href="/playable"
        className="group mt-3 flex h-11 items-center gap-3 overflow-hidden rounded-lg bg-gradient-to-r from-violet-700 via-fuchsia-600 to-violet-600 px-3 ring-1 ring-white/15 transition hover:brightness-110 sm:px-4"
      >
        <BoltIcon className="h-5 w-5 shrink-0 text-white" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-white/90 sm:text-sm">
          <span className="font-heading font-black uppercase tracking-wide text-white">Play free</span>
          <span className="hidden sm:inline"> — {playable.length} games playable right now in your browser, no download.</span>
          <span className="sm:hidden"> — no download, just play.</span>
        </span>
        <span className="flex h-7 shrink-0 items-center rounded-full bg-[#84e33d] px-3.5 font-heading text-xs font-black text-[#14260a] transition group-hover:scale-105">
          Play now
        </span>
      </Link>

      {/* Top picks mosaic */}
      <section className="mt-[18px]" aria-label="Top picks for you">
        <Link href="/popular" className="group/title inline-flex items-center gap-1">
          <h2 className="font-heading text-[15px] font-bold tracking-tight text-white sm:text-[17px]">
            Top picks for you
          </h2>
          <ChevronIcon className="h-4 w-4 text-white/70 transition group-hover/title:translate-x-0.5" />
        </Link>
        <div className="rail-scroll mt-2 overflow-x-auto pb-1">
          <div className="grid auto-rows-[84px] grid-cols-4 gap-2 sm:auto-rows-[104px] lg:w-[calc(100%+196px)] lg:auto-rows-[118px] lg:grid-cols-7">
            {mosaic[0] && <GameTile game={mosaic[0]} className="col-span-2 row-span-2 h-full w-full" />}
            {mosaic[1] && <GameTile game={mosaic[1]} className="h-full w-full" />}
            {mosaic[2] && <GameTile game={mosaic[2]} className="h-full w-full" />}
            {mosaic[3] && <GameTile game={mosaic[3]} className="h-full w-full" />}
            {mosaic[4] && <GameTile game={mosaic[4]} className="h-full w-full" />}
            {mosaic[5] && (
              <GameTile game={mosaic[5]} className="col-span-4 h-full w-full lg:col-span-2 lg:row-span-2" />
            )}
            {mosaic[6] && (
              <GameTile game={mosaic[6]} className="hidden h-full w-full lg:block lg:row-span-2" />
            )}
          </div>
        </div>
      </section>

      <GameRail title="Featured games" href="/popular" games={byRating.slice(0, 12)} />
      <GameRail title="New games" href="/new" games={fill(newest.slice(0, 8), 12, 7)} />

      <GameRail title="KhelDuniya Originals" href="/playable" games={fill(originals, 9, 2)} portrait />

      <GameRail title="Can't stop playing" href="/trending" games={byPlays.slice(0, 12)} />

      <GameRail
        title="Leaderboards"
        subtitle="The most-played games this week - can you beat the top score?"
        href="/popular"
        tint="bg-amber-950/50"
        icon={chip(<TrophyIcon className="h-4 w-4" />, "bg-amber-500")}
        games={fill([...byPlays].reverse().slice(0, 6), 10, 4)}
      />

      <GameRail
        title="Premium perks"
        subtitle="Free account perks: favorites, recently played and your own developer page"
        href="/register"
        tint="bg-violet-950/50"
        icon={chip(<CrownIcon className="h-4 w-4" />, "bg-violet-600")}
        games={fill(byRating.slice(3, 9), 10, 10)}
      />

      {collections.map((c) => (
        <GameRail
          key={c.title}
          title={c.title}
          subtitle={c.subtitle}
          href={c.href}
          tint={c.tint}
          icon={c.icon}
          games={c.games}
        />
      ))}

      {/* Category rails */}
      {categories.map((c, i) => (
        <GameRail
          key={c.slug}
          title={`${c.name} games`}
          href={`/games/${c.slug}`}
          games={fill(gamesByCategory(c.slug), 10, i * 3 + 1)}
        />
      ))}

      {/* Tag rails */}
      {tagRails.map((t, i) => (
        <GameRail
          key={t.tag}
          title={t.title}
          href={`/tag/${t.tag}`}
          games={fill(gamesByTag(t.tag), 10, i * 4 + 2)}
        />
      ))}

      {/* Footer info block + dense chip grid */}
      <section className="mt-8" aria-label="About KhelDuniya games">
        <div className="grid gap-4 rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/5 sm:p-5 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-base font-bold text-white sm:text-lg">
              Free Online Games at {brand.name}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
              {brand.name} brings you free browser games you can play instantly, with no downloads
              and no installs. Start with our own originals like Triple Tile, Parking Jam and Wool
              Connect, then explore puzzle, arcade, racing and board games from our developers.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-base font-bold text-white sm:text-lg">
              Play anywhere, instantly
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
              Every playable game runs right in your browser on phone, tablet and desktop. Make a
              free account to save favorites, pick up where you left off, or publish your own game
              as a developer.{" "}
              <Link href="/about" className="font-bold text-cyan-300 hover:text-cyan-200">
                Learn more
              </Link>
            </p>
          </div>
        </div>
        <nav
          aria-label="All game categories and tags"
          className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
        >
          {footerChips.map((c) => (
            <Link
              key={`${c.label}-${c.href}`}
              href={c.href}
              className="flex h-10 items-center gap-2 rounded-lg bg-white/[0.04] px-3 text-[13px] font-semibold text-white/80 ring-1 ring-white/5 transition hover:bg-white/[0.09] hover:text-white"
            >
              {c.href === "/playable" ? (
                <PlayIcon className="h-4 w-4 shrink-0 text-[#84e33d]" />
              ) : (
                <GamepadIcon className="h-4 w-4 shrink-0 text-white/40" />
              )}
              <span className="truncate">{c.label}</span>
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
