"use client";

import { useMemo, useState } from "react";
import { categories, games } from "@/lib/games";
import GameCard from "./GameCard";

type SortKey = "popular" | "rating" | "newest" | "az";

export default function GamesBrowser({ initialCategory = "all" }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState<SortKey>("popular");
  const [playableOnly, setPlayableOnly] = useState(false);

  const visible = useMemo(() => {
    let list = games.filter((g) => category === "all" || g.category === category);
    if (playableOnly) list = list.filter((g) => g.buildPath);
    const sorted = [...list];
    switch (sort) {
      case "popular":
        sorted.sort((a, b) => b.plays - a.plays);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
        break;
      case "az":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
    return sorted;
  }, [category, sort, playableOnly]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setCategory("all")}
          className={`min-h-[42px] rounded-full px-4 py-2 text-sm font-bold transition active:scale-95 ${
            category === "all" ? "btn-brand text-white" : "bg-white/[0.06] text-muted ring-1 ring-white/10 backdrop-blur hover:bg-white/[0.12] hover:text-white"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setCategory(c.slug)}
            className={`min-h-[42px] rounded-full px-4 py-2 text-sm font-bold transition active:scale-95 ${
              category === c.slug ? "btn-brand text-white" : "bg-white/[0.06] text-muted ring-1 ring-white/10 backdrop-blur hover:bg-white/[0.12] hover:text-white"
            }`}
          >
            {c.name}
          </button>
        ))}
        <label className="ml-1 flex cursor-pointer items-center gap-2 text-sm font-semibold text-muted">
          <input
            type="checkbox"
            checked={playableOnly}
            onChange={(e) => setPlayableOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-cyan-500"
          />
          Playable now only
        </label>
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-muted">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full bg-[#0a1f47] px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15 outline-none backdrop-blur transition focus:ring-2 focus:ring-cyan2"
          >
            <option value="popular">Most played</option>
            <option value="rating">Highest rated</option>
            <option value="newest">Newest</option>
            <option value="az">A to Z</option>
          </select>
        </label>
      </div>

      <p className="mt-4 text-sm text-muted">
        Showing {visible.length} free game{visible.length === 1 ? "" : "s"}
        {playableOnly ? " you can play right now" : ""}.
      </p>

      {visible.length === 0 ? (
        <div className="glass mt-8 rounded-[2rem] p-10 text-center">
          <p className="font-heading text-lg font-extrabold text-white">No games match this filter yet</p>
          <p className="mt-1 text-sm text-muted">Try another category, or turn off the playable-only filter.</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {visible.map((g, i) => (
            <GameCard key={g.slug} game={g} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
