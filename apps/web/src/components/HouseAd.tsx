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
      className={`group relative mx-auto w-full overflow-hidden rounded-[1.6rem] shadow-[0_20px_50px_rgba(2,8,26,0.5)] ring-1 ring-white/15 ${
        slot === "leaderboard" ? "max-w-4xl" : "max-w-sm"
      }`}
    >
      <div className="absolute inset-0">
        <GameCover game={game} large hideBadges />
      </div>
      <div className={`absolute inset-0 ${slot === "rectangle" ? "bg-gradient-to-r from-[#040f27f5] via-[#040f27e0] to-[#040f278c]" : "bg-gradient-to-r from-[#040f27f0] via-[#040f27c2] to-[#040f2740]"}`} />
      <span className="absolute right-3 top-3 z-10 rounded-md bg-black/55 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white/85 ring-1 ring-white/20">
        Ad
      </span>
      <Link href={`/game/${game.slug}`} className="relative flex items-center gap-4 px-5 py-5 sm:px-6">
        <span className="btn-gold flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition group-hover:scale-110">
          <PlayIcon className="ml-0.5 h-7 w-7" />
        </span>
        <span className="min-w-0">
          <span className="block font-heading text-lg font-black leading-tight text-white drop-shadow sm:text-xl">
            Play {game.title} free now
          </span>
          <span className="mt-0.5 block text-sm font-medium leading-snug text-blue-100/85">
            {game.shortDescription} No download.
          </span>
        </span>
        <span className={`ml-auto shrink-0 rounded-full bg-white/10 px-4 py-2 font-heading text-sm font-extrabold text-white ring-1 ring-white/25 backdrop-blur transition group-hover:bg-white/20 ${slot === "rectangle" ? "hidden" : "hidden sm:block"}`}>
          Play free
        </span>
      </Link>
    </aside>
  );
}
