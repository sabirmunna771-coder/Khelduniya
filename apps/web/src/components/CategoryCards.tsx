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
    <div className={`grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 ${detailed ? "lg:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-5"}`}>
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
            className="clay-card animate-rise group relative overflow-hidden rounded-[1.5rem] p-4 ring-1 ring-white/15 hover:ring-cyan2/70 sm:p-5"
          >
            <span className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${style.gradient} opacity-30 blur-2xl transition group-hover:opacity-60`} />
            <span className="shine-sweep" aria-hidden="true" />
            <span className="pointer-events-none absolute inset-x-4 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent" aria-hidden="true" />
            <span className={`icon-clay relative flex h-14 w-14 items-center justify-center rounded-[1.15rem] bg-gradient-to-br ${style.gradient} text-white ring-1 ring-white/40`}>
              <Icon className="relative h-7 w-7 drop-shadow-[0_3px_0_rgba(2,8,26,0.45)]" />
            </span>
            <span className="heading-3d-sm relative mt-4 block font-heading text-base font-extrabold text-white sm:text-lg">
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
