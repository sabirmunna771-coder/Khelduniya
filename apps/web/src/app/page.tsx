import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories, games } from "@/lib/games";
import GameCard, { GameCover } from "@/components/GameCard";
import Rail from "@/components/Rail";
import HouseAd from "@/components/HouseAd";
import { FlameIcon, PlayIcon, SparkleIcon, StarIcon } from "@/components/icons";

export default function HomePage() {
  const featured = games.find((g) => g.featured) ?? games[0];
  const playable = games.filter((g) => g.buildPath);
  const trending = [...games].sort((a, b) => b.plays - a.plays).slice(0, 6);
  const fresh = games.filter((g) => g.isNew).concat(playable).filter((g, i, arr) => arr.indexOf(g) === i).slice(0, 6);
  const popular = [...games].sort((a, b) => b.rating * b.ratingCount - a.rating * a.ratingCount).slice(0, 6);

  return (
    <div className="pb-4">
      <section className="mt-5 overflow-hidden rounded-3xl shadow-card ring-1 ring-white/15">
        <div className="grid lg:grid-cols-2">
          <div className="relative">
            <GameCover game={featured} large />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink/40" />
          </div>
          <div className="flex flex-col justify-center bg-surface p-6 sm:p-8">
            <span className="w-fit rounded-full bg-gold px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-ink">
              Featured game
            </span>
            <h1 className="mt-3 font-heading text-3xl font-black leading-tight text-white sm:text-4xl">
              {brand.name}: {brand.tagline}
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              {brand.positioning} Start with our flagship puzzle{" "}
              <strong className="text-white">{featured.title}</strong> - {featured.shortDescription}
            </p>
            <div className="mt-3 flex items-center gap-4 text-sm text-muted">
              <span className="flex items-center gap-1 font-bold text-gold">
                <StarIcon className="h-4 w-4" /> {featured.rating.toFixed(1)}
              </span>
              <span>{featured.plays.toLocaleString()} plays</span>
              <span className="capitalize">{featured.category}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/game/${featured.slug}`}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet2 to-cyan2 px-6 py-3 font-heading text-base font-extrabold text-white shadow-glow transition hover:brightness-110"
              >
                <PlayIcon className="h-5 w-5" /> Play {featured.title}
              </Link>
              <Link
                href="/games"
                className="rounded-full bg-white/10 px-6 py-3 font-heading text-base font-extrabold text-white ring-1 ring-white/15 transition hover:bg-white/20"
              >
                Browse all games
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6">
        <HouseAd slot="leaderboard" />
      </div>

      <Rail
        title="Playable right now"
        games={playable}
        icon={<PlayIcon className="h-6 w-6 text-lime2" />}
      />
      <Rail
        title="Trending now"
        games={trending}
        icon={<FlameIcon className="h-6 w-6 text-coral" />}
      />
      <Rail
        title="New games"
        games={fresh}
        icon={<SparkleIcon className="h-6 w-6 text-gold" />}
      />

      <section className="mt-12" aria-label="Game categories">
        <h2 className="font-heading text-xl font-extrabold text-white sm:text-2xl">Browse by category</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => {
            const count = games.filter((g) => g.category === c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/games/${c.slug}`}
                className="rounded-2xl bg-surface p-4 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:ring-cyan2/60"
              >
                <span className="font-heading text-base font-extrabold text-white">{c.name}</span>
                <span className="mt-1 block text-xs text-muted">{count} games - free to play</span>
              </Link>
            );
          })}
        </div>
      </section>

      <Rail
        title="Most popular"
        games={popular}
        icon={<StarIcon className="h-6 w-6 text-gold" />}
      />

      <section className="mt-12" aria-label="All games">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-xl font-extrabold text-white sm:text-2xl">All free games</h2>
          <Link href="/games" className="shrink-0 text-sm font-bold text-cyan2 hover:underline">
            View all with filters
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {games.map((g) => (
            <GameCard key={g.slug} game={g} />
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-surface p-6 ring-1 ring-white/10 sm:p-8" aria-label="About KhelDuniya">
        <h2 className="font-heading text-xl font-extrabold text-white">Free games, zero downloads</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          KhelDuniya is a free browser games portal. Every game runs instantly in your browser on
          phone, tablet and desktop - no downloads, no installs, no account needed. We publish our
          own original games first, including Triple Tile, Parking Jam and Wool Connect, and we are
          building a developer platform so indie creators can publish their HTML5 games, reach
          players and earn from ads. New games are added regularly, so bookmark us and come back
          for your daily break.
        </p>
      </section>
    </div>
  );
}
