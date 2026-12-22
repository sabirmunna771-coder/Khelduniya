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
          className={`min-h-[38px] rounded-lg px-4 py-2 text-sm font-semibold transition ${category === "all" ? "bg-violet-600 text-white" : "bg-[#23232b] text-white/65 ring-1 ring-white/[0.08] hover:bg-[#2a2a33] hover:text-white"}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setCategory(c.slug)}
            className={`min-h-[38px] rounded-lg px-4 py-2 text-sm font-semibold transition ${category === c.slug ? "bg-violet-600 text-white" : "bg-[#23232b] text-white/65 ring-1 ring-white/[0.08] hover:bg-[#2a2a33] hover:text-white"}`}
          >
            {c.name}
          </button>
        ))}
        <label className="ml-1 flex cursor-pointer items-center gap-2 text-sm font-medium text-white/65">
          <input
            type="checkbox"
            checked={playableOnly}
            onChange={(e) => setPlayableOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-violet-600"
          />
          Playable now only
        </label>
        <label className="ml-auto flex items-center gap-2 text-sm font-medium text-white/65">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg bg-[#23232b] px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/[0.08] outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="popular">Most played</option>
            <option value="rating">Highest rated</option>
            <option value="newest">Newest</option>
            <option value="az">A to Z</option>
          </select>
        </label>
      </div>

      <p className="mt-3 text-sm text-white/55">
        Showing {visible.length} free game{visible.length === 1 ? "" : "s"}
        {playableOnly ? " you can play right now" : ""}.
      </p>

      {visible.length === 0 ? (
        <div className="panel mt-6 rounded-lg p-8 text-center">
          <p className="text-base font-bold text-white">No games match this filter yet</p>
          <p className="mt-1 text-sm text-white/55">Try another category, or turn off the playable-only filter.</p>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7">
          {visible.map((g, i) => (
            <GameCard key={g.slug} game={g} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
