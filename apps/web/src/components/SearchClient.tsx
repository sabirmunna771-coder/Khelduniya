"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo } from "react";
import { games } from "@/lib/games";
import { track } from "@/lib/analytics";
import GameCard from "./GameCard";

export default function SearchClient() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return games;
    if (q === "playable") return games.filter((g) => g.buildPath);
    return games.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.shortDescription.toLowerCase().includes(q) ||
        g.category.includes(q) ||
        g.tags.some((t) => t.includes(q))
    );
  }, [q]);

  useEffect(() => {
    if (q) track("search", { query: q, results: results.length });
  }, [q, results.length]);

  return (
    <div>
      <h1 className="text-xl font-bold text-white">
        {q ? (
          <>
            Results for <span className="text-violet-300">&ldquo;{q}&rdquo;</span>
          </>
        ) : (
          "Search games"
        )}
      </h1>
      <p className="mt-2 text-sm text-muted">
        {results.length} free game{results.length === 1 ? "" : "s"} found. Use the search box above
        to try another title, category or tag.
      </p>
      {results.length === 0 ? (
        <div className="mt-5 panel rounded-lg p-8 text-center">
          <p className="text-base font-bold text-white">No games found</p>
          <p className="mt-1 text-sm text-muted">
            Try a shorter word like &ldquo;puzzle&rdquo;, &ldquo;snake&rdquo; or &ldquo;tile&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7">
          {results.map((g, i) => (
            <GameCard key={g.slug} game={g} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
