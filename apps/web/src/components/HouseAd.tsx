import Link from "next/link";
import { games } from "@/lib/games";
import { GameCover } from "./GameCard";
import { PlayIcon } from "./icons";

/**
 * Reserved ad slot. Until an ad partner is approved it runs house ads
 * promoting our own playable games, so layout never jumps (no CLS).
 */
export default function HouseAd({ slot = "leaderboard" }: { slot?: "leaderboard" | "rectangle" }) {
  const playable = games.filter((g) => g.buildPath);
  const game = playable[slot === "leaderboard" ? 0 : 1] ?? playable[0];
  if (!game) return null;
  return (
    <aside
      aria-label="Advertisement"
      className={`group relative mx-auto w-full overflow-hidden rounded-lg ring-1 ring-white/10 ${
        slot === "leaderboard" ? "max-w-4xl" : "max-w-sm"
      }`}
    >
      <div className="absolute inset-0">
        <GameCover game={game} large hideBadges />
      </div>
      <div className="absolute inset-0 bg-black/65" />
      <span className="absolute right-3 top-3 z-10 rounded-md bg-black/55 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white/85 ring-1 ring-white/10">
        Ad
      </span>
      <Link href={`/game/${game.slug}`} className="relative flex items-center gap-4 px-5 py-5 sm:px-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white transition group-hover:bg-violet-500">
          <PlayIcon className="ml-0.5 h-7 w-7" />
        </span>
        <span className="min-w-0">
          <span className="block text-base font-bold leading-tight text-white sm:text-lg">
            Play {game.title} free now
          </span>
          <span className="mt-0.5 block text-sm leading-snug text-white/65">
            {game.shortDescription} No download.
          </span>
        </span>
        <span className={`ml-auto shrink-0 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-white/[0.16] ${slot === "rectangle" ? "hidden" : "hidden sm:block"}`}>
          Play free
        </span>
      </Link>
    </aside>
  );
}
