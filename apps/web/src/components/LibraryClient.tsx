"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getGame, type Game } from "@/lib/games";
import { getFavorites, getRecent } from "@/lib/storage";
import GameCard from "./GameCard";

export default function LibraryClient({ mode }: { mode: "favorites" | "recent" }) {
  const [list, setList] = useState<Game[] | null>(null);

  useEffect(() => {
    const slugs = mode === "favorites" ? getFavorites() : getRecent();
    setList(slugs.map((s) => getGame(s)).filter((g): g is Game => Boolean(g)));
  }, [mode]);

  if (list === null) {
    return <p className="mt-6 text-sm text-muted">Loading your games...</p>;
  }

  if (list.length === 0) {
    return (
      <div className="mt-5 panel rounded-lg p-8 text-center">
        <p className="text-base font-bold text-white">
          {mode === "favorites" ? "No favorites yet" : "Nothing played yet"}
        </p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">
          {mode === "favorites"
            ? "Tap the Favorite button on any game page and it will be saved here on this device."
            : "Games you play will appear here so you can jump straight back in."}
        </p>
        <Link
          href="/games"
          className="mt-5 inline-block btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold"
        >
          Browse free games
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7">
      {list.map((g, i) => (
        <GameCard key={g.slug} game={g} index={i} />
      ))}
    </div>
  );
}
