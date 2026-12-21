import Link from "next/link";
import { games } from "@/lib/games";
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
      className={`relative mx-auto w-full overflow-hidden rounded-2xl ring-1 ring-white/10 ${
        slot === "leaderboard" ? "max-w-4xl" : "max-w-sm"
      }`}
      style={{ background: `linear-gradient(120deg, ${game.gradient[0]}, ${game.gradient[1]})` }}
    >
      <span className="absolute right-2 top-2 rounded bg-black/45 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white/85">
        Ad
      </span>
      <Link href={`/game/${game.slug}`} className="flex items-center gap-4 px-5 py-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-card">
          <PlayIcon className="ml-0.5 h-6 w-6" />
        </span>
        <span>
          <span className="block font-heading text-lg font-extrabold leading-tight text-white">
            Play {game.title} free now
          </span>
          <span className="block text-sm text-white/85">{game.shortDescription} No download.</span>
        </span>
      </Link>
    </aside>
  );
}
