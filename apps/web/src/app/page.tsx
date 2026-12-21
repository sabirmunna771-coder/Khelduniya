import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories, formatPlays, games } from "@/lib/games";
import { GameCover } from "@/components/GameCard";
import ExplorePages from "@/components/ExplorePages";
import HouseAd from "@/components/HouseAd";
import {
  CheckIcon,
  ChevronIcon,
  GamepadIcon,
  PlayIcon,
  SparkleIcon,
  StarIcon
} from "@/components/icons";

export default function HomePage() {
  const featured = games.find((g) => g.featured) ?? games[0];
  const playable = games.filter((g) => g.buildPath);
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

      {/* Entry cards to the dedicated pages - the catalogue lives on its own pages, not as sections here */}
      <div className="mt-10">
        <ExplorePages heading="Where do you want to play?" />
      </div>

      {/* Quick category jumps */}
      <nav aria-label="Jump to a category" className="mt-8 flex flex-wrap items-center gap-2">
        <span className="text-sm font-extrabold text-white">Jump to:</span>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/games/${c.slug}`}
            className="rounded-full bg-white/[0.06] px-4 py-2 text-[13px] font-bold text-white ring-1 ring-white/10 transition hover:bg-white/[0.12] hover:ring-cyan2/60"
          >
            {c.name} games
          </Link>
        ))}
      </nav>

      {/* Trust / CTA strip */}
      <section className="glass relative mt-10 overflow-hidden rounded-[2rem] p-6 sm:p-8" aria-label="Why KhelDuniya">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-6">
          <div className="min-w-[240px] flex-1">
            <h2 className="font-heading text-2xl font-black tracking-tight text-white">
              Free games, <span className="text-gradient-gold">zero downloads</span>
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-blue-100/80">
              Every game runs instantly in your browser on phone, tablet and desktop. We publish our
              own original games first, including Triple Tile, Parking Jam and Wool Connect.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass-soft rounded-3xl px-4 py-3 text-center">
              <p className="font-heading text-xl font-black text-white">{games.length}</p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Games</p>
            </div>
            <div className="glass-soft rounded-3xl px-4 py-3 text-center">
              <p className="font-heading text-xl font-black text-white">{playable.length}</p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Playable now</p>
            </div>
            <Link
              href="/playable"
              className="btn-gold flex items-center gap-2 rounded-full px-6 py-3.5 font-heading text-base font-black"
            >
              <PlayIcon className="h-4 w-4" /> Start playing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
