import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories, games, gamesByCategory, type Game } from "@/lib/games";
import { ContinuePlaying, GameRail, GameTile } from "@/components/HomeRails";
import { BoltIcon, ChevronIcon, GamepadIcon, PlayIcon } from "@/components/icons";

const bySlug = (slug: string) => games.find((g) => g.slug === slug);
const pick = (slugs: string[]): Game[] =>
  slugs.map(bySlug).filter((g): g is Game => Boolean(g));

const ownerSlugs = [
  "triple-tile",
  "parking-jam",
  "wool-connect",
  "sweet-pop",
  "bubble-shooter",
  "water-color-sort"
];

export default function HomePage() {
  const playable = games.filter((g) => g.buildPath);
  const originals = pick(ownerSlugs);
  const byPlays = [...games].sort((a, b) => b.plays - a.plays);
  const byRating = [...games].sort((a, b) => b.rating - a.rating || b.plays - a.plays);
  const newest = [...games].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  // Top Picks mosaic: one big tile, two small, one wide (2 rows on desktop).
  const mosaic = pick(["triple-tile", "parking-jam", "sweet-pop", "bubble-shooter"]);

  const collections = [
    {
      title: "Train your brain",
      subtitle: "Puzzles and challenges that keep you thinking",
      href: "/games/puzzle",
      tint: "bg-gradient-to-r from-teal-900/90 via-teal-800/60 to-transparent",
      games: pick(["triple-tile", "water-color-sort", "memory-match", "sudoku-daily", "block-blast", "parking-jam", "chess-master"])
    },
    {
      title: "Adrenaline rush",
      subtitle: "Buckle up. Pure action, reflexes and adrenaline",
      href: "/trending",
      tint: "bg-gradient-to-r from-rose-950/95 via-rose-900/60 to-transparent",
      games: pick(["neon-snake", "sky-hop", "brick-breaker", "reaction-tap", "bubble-shooter", "city-parking-3d"])
    },
    {
      title: "5-minute fun",
      subtitle: "Quick games made for your next break",
      href: "/playable",
      tint: "bg-gradient-to-r from-amber-900/80 via-amber-800/50 to-transparent",
      games: pick(["bubble-pop", "reaction-tap", "sky-hop", "sweet-pop", "neon-snake", "brick-breaker"])
    },
    {
      title: "Timeless classics",
      subtitle: "Great games everyone grew up with",
      href: "/games/board",
      tint: "bg-gradient-to-r from-violet-950/95 via-violet-900/60 to-transparent",
      games: pick(["chess-master", "ludo-kingdom", "sudoku-daily", "memory-match", "brick-breaker", "neon-snake", "bubble-shooter"])
    },
    {
      title: "Just relax",
      subtitle: "Sit back and enjoy the moments where everything clicks",
      href: "/games/casual",
      tint: "bg-gradient-to-r from-emerald-950/95 via-emerald-900/60 to-transparent",
      games: pick(["wool-connect", "water-color-sort", "fruit-merge", "sweet-pop", "triple-tile", "bubble-pop"])
    }
  ];

  return (
    <div className="pb-2">
      <h1 className="sr-only">
        {brand.name} - free online games, no download
      </h1>

      <ContinuePlaying fallback={originals.slice(0, 4)} />

      {/* Promo strip */}
      <Link
        href="/playable"
        className="group mt-4 flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-violet-700 via-fuchsia-600 to-violet-600 px-4 py-3 ring-1 ring-white/20 transition hover:brightness-110"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40">
          <BoltIcon className="h-5 w-5 text-white" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-heading text-sm font-black uppercase tracking-wide text-white sm:text-base">
            Play free, no download
          </span>
          <span className="block truncate text-xs font-medium text-white/85">
            {playable.length} games playable right now in your browser, on phone and desktop.
          </span>
        </span>
        <span className="shrink-0 rounded-full bg-lime-400 px-3.5 py-1.5 font-heading text-xs font-black text-lime-950 transition group-hover:scale-105">
          Play now
        </span>
      </Link>

      {/* Top picks mosaic */}
      <section className="mt-7" aria-label="Top picks for you">
        <Link href="/popular" className="group/title flex items-center gap-1 px-0.5">
          <h2 className="font-heading text-[17px] font-black tracking-tight text-white sm:text-lg">
            Top picks for you
          </h2>
          <ChevronIcon className="h-4 w-4 text-white/80 transition group-hover/title:translate-x-0.5" />
        </Link>
        <div className="mt-2 grid auto-rows-[104px] grid-cols-2 gap-2 sm:auto-rows-[128px] lg:auto-rows-[148px] lg:grid-cols-4">
          {mosaic[0] && <GameTile game={mosaic[0]} className="col-span-2 row-span-2 h-full w-full" />}
          {mosaic[1] && <GameTile game={mosaic[1]} className="h-full w-full" />}
          {mosaic[2] && <GameTile game={mosaic[2]} className="h-full w-full" />}
          {mosaic[3] && <GameTile game={mosaic[3]} className="col-span-2 h-full w-full" />}
        </div>
      </section>

      <GameRail title="Featured games" href="/popular" games={byRating.slice(0, 10)} />
      <GameRail title="New games" href="/new" games={newest.slice(0, 10)} />

      <GameRail
        title="KhelDuniya Originals"
        href="/playable"
        games={originals}
        portrait
      />

      <GameRail title="Can't stop playing" href="/trending" games={byPlays.slice(0, 10)} />

      {collections.map((c) => (
        <GameRail key={c.title} title={c.title} subtitle={c.subtitle} href={c.href} tint={c.tint} games={c.games} />
      ))}

      {/* Category rails */}
      {categories.map((c) => (
        <GameRail
          key={c.slug}
          title={`${c.name} Games`}
          href={`/games/${c.slug}`}
          games={gamesByCategory(c.slug)}
        />
      ))}

      {/* Footer info block + category chips */}
      <section className="mt-10 grid gap-2 lg:grid-cols-[1.2fr_2fr]" aria-label="About KhelDuniya games">
        <div className="rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/10">
          <h2 className="font-heading text-lg font-black text-white">
            Free Online Games at {brand.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            {brand.name} brings you free browser games you can play instantly, with no downloads and
            no installs. Start with our own originals like Triple Tile, Parking Jam and Wool
            Connect, then explore puzzle, arcade, racing and board games from our developers. Just
            tap a game and play, on phone, tablet or desktop.
          </p>
          <Link href="/about" className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold text-cyan-300 hover:text-cyan-200">
            Learn more <ChevronIcon className="h-4 w-4" />
          </Link>
        </div>
        <nav aria-label="All game categories" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/games/${c.slug}`}
              className="flex items-center gap-2.5 rounded-2xl bg-white/[0.05] px-4 py-3.5 font-heading text-sm font-extrabold text-white ring-1 ring-white/10 transition hover:bg-white/[0.12]"
            >
              <GamepadIcon className="h-5 w-5 shrink-0 text-cyan-300" />
              {c.name}
            </Link>
          ))}
          <Link
            href="/playable"
            className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-700 to-fuchsia-600 px-4 py-3.5 font-heading text-sm font-extrabold text-white ring-1 ring-white/20 transition hover:brightness-110"
          >
            <PlayIcon className="h-5 w-5 shrink-0" />
            Playable Now
          </Link>
        </nav>
      </section>
    </div>
  );
}
