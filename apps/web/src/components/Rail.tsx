import type { Game } from "@/lib/games";
import GameCard from "./GameCard";

export default function Rail({
  title,
  games,
  icon
}: {
  title: string;
  games: Game[];
  icon?: React.ReactNode;
}) {
  if (games.length === 0) return null;
  return (
    <section className="mt-10" aria-label={title}>
      <h2 className="flex items-center gap-2 font-heading text-xl font-extrabold text-white sm:text-2xl">
        {icon}
        {title}
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
        {games.map((g) => (
          <GameCard key={g.slug} game={g} />
        ))}
      </div>
    </section>
  );
}
