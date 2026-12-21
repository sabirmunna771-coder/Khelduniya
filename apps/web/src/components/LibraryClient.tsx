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
      <div className="mt-8 rounded-3xl bg-surface p-8 text-center ring-1 ring-white/10">
        <p className="font-heading text-lg font-extrabold text-white">
          {mode === "favorites" ? "No favorites yet" : "Nothing played yet"}
        </p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">
          {mode === "favorites"
            ? "Tap the Favorite button on any game page and it will be saved here on this device."
            : "Games you play will appear here so you can jump straight back in."}
        </p>
        <Link
          href="/games"
          className="mt-5 inline-block rounded-full bg-gradient-to-r from-violet2 to-cyan2 px-6 py-3 font-heading text-sm font-extrabold text-white"
        >
          Browse free games
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
      {list.map((g) => (
        <GameCard key={g.slug} game={g} />
      ))}
    </div>
  );
}
