import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories, formatPlays, games } from "@/lib/games";
import GameCard, { GameCover } from "@/components/GameCard";
import Rail, { SectionHeader } from "@/components/Rail";
import HouseAd from "@/components/HouseAd";
import {
  BoltIcon,
  CarIcon,
  CheckIcon,
  ChevronIcon,
  DiceIcon,
  FlameIcon,
  GamepadIcon,
  GridIcon,
  PlayIcon,
  PuzzleIcon,
  SparkleIcon,
  StarIcon,
  TrophyIcon
} from "@/components/icons";

const categoryStyle: Record<string, { icon: typeof PuzzleIcon; gradient: string }> = {
  puzzle: { icon: PuzzleIcon, gradient: "from-violet-600 to-fuchsia-500" },
  arcade: { icon: BoltIcon, gradient: "from-amber-500 to-orange-600" },
  racing: { icon: CarIcon, gradient: "from-rose-500 to-red-600" },
  board: { icon: DiceIcon, gradient: "from-teal-500 to-cyan-600" },
  casual: { icon: GamepadIcon, gradient: "from-sky-500 to-indigo-600" }
};

export default function HomePage() {
  const featured = games.find((g) => g.featured) ?? games[0];
  const playable = games.filter((g) => g.buildPath);
  const trending = [...games].sort((a, b) => b.plays - a.plays).slice(0, 8);
  const fresh = games.filter((g) => g.isNew).concat(playable).filter((g, i, arr) => arr.indexOf(g) === i).slice(0, 8);
  const popular = [...games].sort((a, b) => b.rating * b.ratingCount - a.rating * a.ratingCount).slice(0, 8);
  const totalPlays = games.reduce((sum, g) => sum + g.plays, 0);

  return (
    <div className="pb-4">
      {/* Cinematic hero */}
      <section className="animate-rise relative mt-5 overflow-hidden rounded-[2rem] shadow-[0_34px_90px_rgba(2,8,26,0.65)] ring-1 ring-white/15">
        <div className="absolute inset-0">
          <GameCover game={featured} large hideBadges />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050f28f7] via-[#071a3de6] to-[#071a3d6b]" />
        <div className="absolute inset-0 bg-[#050f2847]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f28d9] via-transparent to-violet-900/25" />
        <div className="animate-glow-drift pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-violet-600/35 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-cyan-500/25 blur-3xl" />

        {/* Floating playable tiles */}
        <div className="pointer-events-none absolute right-10 top-8 hidden xl:block" aria-hidden="true">
          {playable.slice(0, 3).map((g, i) => (
            <div
              key={g.slug}
              className="animate-float absolute w-36 overflow-hidden rounded-3xl shadow-[0_24px_50px_rgba(2,8,26,0.6)] ring-1 ring-white/30"
              style={{
                right: `${i * 118}px`,
                top: `${(i % 2) * 92 + i * 14}px`,
                ["--tilt" as string]: `${[-7, 5, -4][i]}deg`,
                animationDelay: `${i * 0.9}s`,
                zIndex: 3 - i
              }}
            >
              <GameCover game={g} />
              <p className="bg-[#081c42eb] px-3 py-2 font-heading text-[13px] font-extrabold text-white backdrop-blur">
                {g.title}
              </p>
            </div>
          ))}
        </div>

        <div className="relative max-w-2xl px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
          <span className="chip text-gold ring-gold/50" style={{ background: "rgba(4,15,39,0.72)" }}>
            <SparkleIcon className="h-3.5 w-3.5" />
            Featured game - {featured.title}
          </span>
          <h1 className="mt-5 font-heading text-[2.6rem] font-black leading-[1.02] tracking-tight text-white drop-shadow-[0_6px_24px_rgba(2,8,26,0.7)] sm:text-6xl">
            {brand.nameParts[0]}
            <span className="text-gradient">{brand.nameParts[1]}</span>
            <span className="mt-2 block text-[1.65rem] leading-tight sm:text-4xl">
              A world of <span className="text-gradient-gold">free games</span>,
              <br className="hidden sm:block" /> ready in one tap.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-blue-100/85 sm:text-base">
            {brand.positioning} Start with our flagship puzzle{" "}
            <strong className="text-white">{featured.title}</strong> - {featured.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="chip text-white">
              <StarIcon className="h-3.5 w-3.5 text-gold" /> {featured.rating.toFixed(1)} rating
            </span>
            <span className="chip text-white">
              <PlayIcon className="h-3 w-3 text-cyan-300" /> {formatPlays(totalPlays)} plays
            </span>
            <span className="chip text-white">
              <GamepadIcon className="h-4 w-4 text-violet-300" /> {games.length} games - {playable.length} playable now
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/game/${featured.slug}`}
              className="btn-gold flex items-center gap-2.5 rounded-full py-3.5 pl-5 pr-8 font-heading text-lg font-black"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3a2400] text-gold">
                <PlayIcon className="ml-0.5 h-5 w-5" />
              </span>
              Play {featured.title}
            </Link>
            <Link
              href="/games"
              className="glass flex items-center gap-1.5 rounded-full px-6 py-3.5 font-heading text-base font-extrabold text-white transition hover:bg-white/[0.14]"
            >
              Browse all games
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-blue-100/80">
            {["No download", "No install", "Free on phone and desktop"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-300/40">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-7">
        <HouseAd slot="leaderboard" />
      </div>

      <Rail
        title="Playable right now"
        subtitle="Jump in instantly - these run in your browser today"
        games={playable}
        icon={<PlayIcon className="ml-0.5 h-5 w-5" />}
        iconClass="from-emerald-500 to-teal-500"
        href="/search?q=playable"
      />
      <Rail
        title="Trending now"
        subtitle="What everyone is playing this week"
        games={trending}
        icon={<FlameIcon className="h-5 w-5" />}
        iconClass="from-orange-500 to-rose-600"
        href="/games"
      />
      <Rail
        title="New games"
        subtitle="Fresh arrivals on KhelDuniya"
        games={fresh}
        icon={<SparkleIcon className="h-5 w-5" />}
        iconClass="from-amber-500 to-orange-600"
        href="/games"
      />

      <section className="mt-12" aria-label="Game categories">
        <SectionHeader
          title="Browse by category"
          subtitle="Find your next favourite in seconds"
          icon={<GridIcon className="h-5 w-5" />}
          href="/games"
        />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {categories.map((c, i) => {
            const count = games.filter((g) => g.category === c.slug).length;
            const style = categoryStyle[c.slug] ?? categoryStyle.casual;
            const Icon = style.icon;
            return (
              <Link
                key={c.slug}
                href={`/games/${c.slug}`}
                style={{ animationDelay: `${i * 70}ms` }}
                className="animate-rise group relative overflow-hidden rounded-[1.4rem] bg-gradient-to-b from-white/[0.09] to-white/[0.03] p-4 shadow-[0_16px_38px_rgba(2,8,26,0.45)] ring-1 ring-white/10 transition duration-300 hover:-translate-y-1.5 hover:ring-cyan2/60 sm:p-5"
              >
                <span className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${style.gradient} opacity-25 blur-2xl transition group-hover:opacity-50`} />
                <span className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${style.gradient} text-white shadow-lg ring-1 ring-white/25 transition duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                  <Icon className="h-6 w-6" />
                </span>
                <span className="relative mt-3.5 block font-heading text-base font-extrabold text-white sm:text-lg">
                  {c.name}
                </span>
                <span className="relative mt-0.5 flex items-center gap-1 text-xs font-semibold text-muted">
                  {count} games - free to play
                  <ChevronIcon className="h-3 w-3 text-cyan-300 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <Rail
        title="Most popular"
        subtitle="Highest rated by our players"
        games={popular}
        icon={<TrophyIcon className="h-5 w-5" />}
        iconClass="from-amber-500 to-yellow-600"
        href="/games"
      />

      <section className="mt-12" aria-label="All games">
        <SectionHeader
          title="All free games"
          subtitle="Every game in the KhelDuniya catalogue"
          icon={<GamepadIcon className="h-5 w-5" />}
          href="/games"
          hrefLabel="View all with filters"
        />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {games.map((g, i) => (
            <GameCard key={g.slug} game={g} index={i} />
          ))}
        </div>
      </section>

      <section className="glass relative mt-12 overflow-hidden rounded-[2rem] p-6 sm:p-9" aria-label="About KhelDuniya">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="relative grid items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="chip text-cyan-200">Why KhelDuniya</span>
            <h2 className="mt-3 font-heading text-2xl font-black tracking-tight text-white sm:text-3xl">
              Free games, <span className="text-gradient-gold">zero downloads</span>
            </h2>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-blue-100/80 sm:text-[15px]">
              KhelDuniya is a free browser games portal. Every game runs instantly in your browser on
              phone, tablet and desktop - no downloads, no installs, no account needed. We publish our
              own original games first, including Triple Tile, Parking Jam and Wool Connect, and we are
              building a developer platform so indie creators can publish their HTML5 games, reach
              players and earn from ads. New games are added regularly, so bookmark us and come back
              for your daily break.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center lg:w-80">
            {[
              { value: `${games.length}`, label: "Games" },
              { value: `${playable.length}`, label: "Playable now" },
              { value: formatPlays(totalPlays), label: "Total plays" }
            ].map((s) => (
              <div key={s.label} className="glass-soft rounded-3xl px-3 py-4">
                <p className="font-heading text-2xl font-black text-white">{s.value}</p>
                <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wide text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
