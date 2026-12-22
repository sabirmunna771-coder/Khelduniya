import Link from "next/link";
import { categories, games } from "@/lib/games";
import { BoltIcon, CarIcon, ChevronIcon, DiceIcon, GamepadIcon, PuzzleIcon } from "./icons";

export const categoryStyle: Record<string, { icon: typeof PuzzleIcon; color: string }> = {
  puzzle: { icon: PuzzleIcon, color: "bg-violet-600" },
  arcade: { icon: BoltIcon, color: "bg-amber-500" },
  racing: { icon: CarIcon, color: "bg-rose-500" },
  board: { icon: DiceIcon, color: "bg-teal-500" },
  casual: { icon: GamepadIcon, color: "bg-sky-500" }
};

/** Category cards, each linking to its own /games/[category] page. */
export default function CategoryCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={`grid grid-cols-2 gap-2 ${detailed ? "lg:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-5"}`}>
      {categories.map((c) => {
        const count = games.filter((g) => g.category === c.slug).length;
        const playable = games.filter((g) => g.category === c.slug && g.buildPath).length;
        const style = categoryStyle[c.slug] ?? categoryStyle.casual;
        const Icon = style.icon;
        return (
          <Link
            key={c.slug}
            href={`/games/${c.slug}`}
            className="panel group relative rounded-lg p-4 transition hover:bg-[#212129]"
          >
            <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${style.color} text-white`}>
              <Icon className="h-6 w-6" />
            </span>
            <span className="mt-3 block text-base font-bold text-white">
              {c.name}
            </span>
            {detailed && (
              <span className="mt-1 block text-xs leading-relaxed text-white/55 sm:text-[13px]">
                {c.description}
              </span>
            )}
            <span className="mt-1.5 flex items-center gap-1 text-xs font-medium text-white/55">
              {count} games{playable > 0 ? ` - ${playable} playable now` : " - free to play"}
              <ChevronIcon className="h-3 w-3 text-white/40 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
