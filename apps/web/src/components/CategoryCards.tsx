import Link from "next/link";
import { categories, games } from "@/lib/games";
import { BoltIcon, CarIcon, ChevronIcon, DiceIcon, GamepadIcon, PuzzleIcon } from "./icons";

export const categoryStyle: Record<string, { icon: typeof PuzzleIcon; gradient: string }> = {
  puzzle: { icon: PuzzleIcon, gradient: "from-violet-600 to-fuchsia-500" },
  arcade: { icon: BoltIcon, gradient: "from-amber-500 to-orange-600" },
  racing: { icon: CarIcon, gradient: "from-rose-500 to-red-600" },
  board: { icon: DiceIcon, gradient: "from-teal-500 to-cyan-600" },
  casual: { icon: GamepadIcon, gradient: "from-sky-500 to-indigo-600" }
};

/** Category cards, each linking to its own /games/[category] page. */
export default function CategoryCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${detailed ? "lg:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-5"}`}>
      {categories.map((c, i) => {
        const count = games.filter((g) => g.category === c.slug).length;
        const playable = games.filter((g) => g.category === c.slug && g.buildPath).length;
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
            {detailed && (
              <span className="relative mt-1 block text-xs leading-relaxed text-muted sm:text-[13px]">
                {c.description}
              </span>
            )}
            <span className="relative mt-1.5 flex items-center gap-1 text-xs font-semibold text-muted">
              {count} games{playable > 0 ? ` - ${playable} playable now` : " - free to play"}
              <ChevronIcon className="h-3 w-3 text-cyan-300 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
