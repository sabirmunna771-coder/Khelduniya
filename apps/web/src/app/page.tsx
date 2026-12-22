import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories, formatPlays, games } from "@/lib/games";
import GameCard, { GameCover } from "@/components/GameCard";
import ExplorePages from "@/components/ExplorePages";
import HeroParallax from "@/components/HeroParallax";
import HouseAd from "@/components/HouseAd";
import {
  CheckIcon,
  ChevronIcon,
  GamepadIcon,
  PlayIcon,
  SparkleIcon,
  StarIcon
} from "@/components/icons";

/** Floating extruded tiles that make up the hero 3D scene (desktop cluster). */
const heroTiles = [
  { right: "248px", top: "118px", width: "13.5rem", z: 30, ry: "-17deg", rx: "7deg", tilt: "-4deg", delay: "0s", depth: "parallax-mid" },
  { right: "30px", top: "34px", width: "11.5rem", z: 20, ry: "-22deg", rx: "9deg", tilt: "5deg", delay: "0.9s", depth: "parallax-far" },
  { right: "64px", top: "322px", width: "10.5rem", z: 25, ry: "-13deg", rx: "5deg", tilt: "-6deg", delay: "1.7s", depth: "parallax-near" },
  { right: "386px", top: "26px", width: "8.5rem", z: 10, ry: "-26deg", rx: "11deg", tilt: "7deg", delay: "2.4s", depth: "parallax-far" }
];

/** Home grid: owner's 6 games + Brick Breaker + Sky Hop, all playable. */
const homeGridSlugs = [
  "triple-tile",
  "parking-jam",
  "wool-connect",
  "sweet-pop",
  "bubble-shooter",
  "water-color-sort",
  "brick-breaker",
  "sky-hop"
];

export default function HomePage() {
  const featured = games.find((g) => g.featured) ?? games[0];
  const playable = games.filter((g) => g.buildPath);
  const homeGames = homeGridSlugs
    .map((slug) => games.find((g) => g.slug === slug))
    .filter((g): g is (typeof games)[number] => Boolean(g));
  const totalPlays = games.reduce((sum, g) => sum + g.plays, 0);

  return (
    <div className="pb-4">
      {/* 3D hero scene: layered aurora, sparkles, perspective floor and
          floating extruded game tiles with pointer parallax */}
      <HeroParallax className="hero-scene animate-rise relative mt-5 overflow-hidden rounded-[2.2rem] ring-1 ring-white/20">
        <div className="parallax-bg absolute inset-0" aria-hidden="true">
          <GameCover game={featured} large hideBadges />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050f28f7] via-[#071a3de0] to-[#071a3d59]" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040c22f2] via-transparent to-violet-900/30" aria-hidden="true" />

        {/* Layered aurora */}
        <div className="aurora animate-glow-drift -left-24 top-0 h-80 w-80 bg-violet-600/45" aria-hidden="true" />
        <div className="aurora animate-aurora right-[16%] top-[-70px] h-72 w-[30rem] bg-fuchsia-600/30" aria-hidden="true" />
        <div className="aurora animate-glow-drift -right-16 bottom-6 h-72 w-72 bg-cyan-500/35" style={{ animationDelay: "2.2s" }} aria-hidden="true" />
        <div className="sparkles" aria-hidden="true" />

        {/* Perspective floor + warm floor glow */}
        <div className="hero-floor" aria-hidden="true" />
        <div className="hero-floor-glow" aria-hidden="true" />

        {/* Floating clay orbs */}
        <div className="parallax-near pointer-events-none absolute right-5 top-5 z-[6] sm:right-10 sm:top-8" aria-hidden="true">
          <span className="orb-3d animate-float flex h-12 w-12 items-center justify-center bg-gradient-to-b from-amber-200 via-gold to-orange-500 text-[#3a2400] sm:h-14 sm:w-14" style={{ ["--tilt" as string]: "8deg" }}>
            <StarIcon className="h-6 w-6 drop-shadow-[0_2px_0_rgba(255,255,255,0.6)]" />
          </span>
        </div>
        <div className="parallax-mid pointer-events-none absolute bottom-24 right-[44%] z-[6] hidden xl:block" aria-hidden="true">
          <span className="orb-3d animate-float flex h-11 w-11 items-center justify-center bg-gradient-to-b from-cyan-200 via-cyan-400 to-cyan-600 text-white" style={{ ["--tilt" as string]: "-10deg", animationDelay: "1.3s" }}>
            <PlayIcon className="ml-0.5 h-5 w-5 drop-shadow-[0_2px_0_rgba(2,8,26,0.45)]" />
          </span>
        </div>
        <div className="parallax-far pointer-events-none absolute left-[46%] top-10 z-[6] hidden xl:block" aria-hidden="true">
          <span className="orb-3d animate-float flex h-10 w-10 items-center justify-center bg-gradient-to-b from-fuchsia-300 via-fuchsia-500 to-violet-700 text-white" style={{ ["--tilt" as string]: "12deg", animationDelay: "2s" }}>
            <SparkleIcon className="h-5 w-5 drop-shadow-[0_2px_0_rgba(2,8,26,0.45)]" />
          </span>
        </div>

        {/* Floating extruded game tiles (wide screens) */}
        <div className="pointer-events-none absolute inset-0 z-[5] hidden xl:block" aria-hidden="true">
          {playable.slice(0, 4).map((g, i) => {
            const t = heroTiles[i];
            return (
              <div
                key={g.slug}
                className={`${t.depth} absolute`}
                style={{ right: t.right, top: t.top, width: t.width, zIndex: t.z }}
              >
                <div
                  className="animate-float-3d relative"
                  style={{
                    ["--ry" as string]: t.ry,
                    ["--rx" as string]: t.rx,
                    ["--tilt" as string]: t.tilt,
                    animationDelay: t.delay
                  }}
                >
                  <span className="tile-floor" />
                  <div className="tile-3d relative overflow-hidden rounded-[1.6rem] ring-1 ring-white/40">
                    <GameCover game={g} />
                    <p className="bg-gradient-to-b from-[#0d2a5e] to-[#061633] px-3.5 py-2.5 font-heading text-sm font-extrabold text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.25)]">
                      {g.title}
                    </p>
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="parallax-content relative z-10 max-w-2xl px-6 pb-8 pt-10 sm:px-10 sm:pt-14 lg:pt-16 xl:pb-16">
          <span className="chip text-gold ring-gold/50" style={{ background: "rgba(4,15,39,0.72)" }}>
            <SparkleIcon className="h-3.5 w-3.5" />
            Featured game - {featured.title}
          </span>
          <h1 className="heading-3d mt-6 font-heading text-[2.85rem] font-black leading-[1.0] tracking-tight text-white sm:text-7xl">
            {brand.nameParts[0]}
            <span className="text-gradient">{brand.nameParts[1]}</span>
            <span className="heading-3d-sm mt-3 block text-[1.7rem] leading-tight sm:text-[2.6rem]">
              A world of <span className="text-gradient-gold">free games</span>,
              <br className="hidden sm:block" /> ready in one tap.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] font-medium leading-relaxed text-blue-100/90 [text-shadow:0_2px_10px_rgba(2,8,26,0.9)] sm:text-base">
            {brand.positioning} Start with our flagship puzzle{" "}
            <strong className="text-white">{featured.title}</strong> - {featured.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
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

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={`/game/${featured.slug}`}
              className="btn-gold flex items-center gap-3 rounded-full py-4 pl-5 pr-9 font-heading text-lg font-black sm:text-xl"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#5a3d05] to-[#3a2400] text-gold shadow-[0_4px_0_rgba(20,12,0,0.9),inset_0_2px_0_rgba(255,214,102,0.55)] ring-1 ring-amber-200/40">
                <PlayIcon className="ml-0.5 h-5 w-5" />
              </span>
              Play {featured.title}
            </Link>
            <Link
              href="/games"
              className="glass btn-glass-3d flex items-center gap-1.5 rounded-full px-7 py-4 font-heading text-base font-extrabold text-white"
            >
              Browse all games
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-[13px] font-bold text-blue-100/90 [text-shadow:0_2px_8px_rgba(2,8,26,0.9)]">
            {["No download", "No install", "Free on phone and desktop"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-emerald-300 to-emerald-500 text-emerald-950 shadow-[0_4px_0_rgba(6,60,28,0.9),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-emerald-200/60">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Extruded tile strip for phone / tablet, where the floating
            cluster does not fit beside the headline */}
        <div className="relative z-10 px-6 pb-11 pr-8 sm:px-10 xl:hidden" aria-hidden="true">
          <div className="grid max-w-2xl grid-cols-4 gap-3 sm:gap-5" style={{ perspective: "800px" }}>
            {playable.slice(0, 4).map((g, i) => (
              <div
                key={g.slug}
                style={{ transform: `rotateY(${[-13, -6, 6, 13][i]}deg)`, transformStyle: "preserve-3d" }}
              >
               <div
                className="animate-float"
                style={{
                  ["--tilt" as string]: `${[-5, 4, -3, 5][i]}deg`,
                  animationDelay: `${i * 0.7}s`
                }}
               >
                <div className="tile-3d relative overflow-hidden rounded-2xl ring-1 ring-white/40">
                  <GameCover game={g} hideBadges />
                  <p className="truncate bg-gradient-to-b from-[#0d2a5e] to-[#061633] px-2 py-1.5 text-center font-heading text-[11px] font-extrabold text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.25)] sm:text-xs">
                    {g.title}
                  </p>
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />
                </div>
               </div>
              </div>
            ))}
          </div>
        </div>
      </HeroParallax>

      <div className="mt-8">
        <HouseAd slot="leaderboard" />
      </div>

      {/* Featured games: 8 playable games, 4 columns x 2 rows on desktop,
          2 columns on mobile. Show More goes straight to the Games page. */}
      <section className="mt-11" aria-label="Featured games">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="heading-3d-sm font-heading text-3xl font-black tracking-tight text-white sm:text-4xl">
            Play <span className="text-gradient-gold">Now</span>
          </h2>
          <p className="text-sm font-bold text-blue-100/80">
            {homeGames.length} featured games - free, no download
          </p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-7">
          {homeGames.map((g, i) => (
            <GameCard key={g.slug} game={g} index={i} />
          ))}
        </div>
        <div className="mt-9 flex justify-center">
          <Link
            href="/games"
            className="btn-gold flex w-full items-center justify-center gap-2.5 rounded-full px-10 font-heading text-lg font-black sm:w-auto sm:min-w-[320px]"
            style={{ paddingTop: "1.05rem", paddingBottom: "1.05rem" }}
          >
            Show More Games
            <ChevronIcon className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Entry cards to the dedicated pages - the full catalogue lives on its own pages */}
      <div className="mt-11">
        <ExplorePages heading="Where do you want to play?" />
      </div>

      {/* Quick category jumps */}
      <nav aria-label="Jump to a category" className="mt-9 flex flex-wrap items-center gap-2.5">
        <span className="heading-3d-sm text-sm font-extrabold text-white">Jump to:</span>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/games/${c.slug}`}
            className="nav-pill rounded-full bg-gradient-to-b from-white/[0.16] to-white/[0.05] px-4 py-2.5 text-[13px] font-extrabold text-white ring-1 ring-white/15 hover:ring-cyan2/70"
          >
            {c.name} games
          </Link>
        ))}
      </nav>

      {/* Trust / CTA strip */}
      <section className="glass relative mt-11 overflow-hidden rounded-[2.2rem] p-6 sm:p-8" aria-label="Why KhelDuniya">
        <div className="aurora animate-glow-drift -right-20 -top-24 h-64 w-64 bg-violet-600/40" aria-hidden="true" />
        <div className="aurora animate-aurora -bottom-24 left-1/3 h-56 w-56 bg-cyan-500/30" aria-hidden="true" />
        <div className="sparkles" aria-hidden="true" />
        <div className="hero-floor-glow" aria-hidden="true" />
        <div className="relative flex flex-wrap items-center gap-6">
          <div className="min-w-[240px] flex-1">
            <h2 className="heading-3d-sm font-heading text-2xl font-black tracking-tight text-white sm:text-3xl">
              Free games, <span className="text-gradient-gold">zero downloads</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100/85">
              Every game runs instantly in your browser on phone, tablet and desktop. We publish our
              own original games first, including Triple Tile, Parking Jam and Wool Connect.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <div className="glass-soft rounded-[1.4rem] px-5 py-3.5 text-center">
              <p className="heading-3d-sm font-heading text-2xl font-black text-white">{games.length}</p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Games</p>
            </div>
            <div className="glass-soft rounded-[1.4rem] px-5 py-3.5 text-center">
              <p className="heading-3d-sm font-heading text-2xl font-black text-white">{playable.length}</p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Playable now</p>
            </div>
            <Link
              href="/playable"
              className="btn-gold flex items-center gap-2 rounded-full px-7 py-4 font-heading text-base font-black"
            >
              <PlayIcon className="h-4 w-4" /> Start playing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
