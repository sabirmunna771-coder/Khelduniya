import type { Metadata } from "next";
import GamesBrowser from "@/components/GamesBrowser";
import HouseAd from "@/components/HouseAd";

export const metadata: Metadata = {
  title: "All Free Online Games",
  description:
    "Browse every free game on KhelDuniya. Puzzle, arcade, racing, board and casual games that play instantly in your browser, no download needed.",
  alternates: { canonical: "/games" }
};

export default function GamesPage() {
  return (
    <div className="py-6">
      <h1 className="font-heading text-4xl font-black tracking-tight text-white">All free games</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Every game on KhelDuniya is free and runs in your browser. Filter by category, sort by
        popularity or rating, and tap a game to play instantly on phone or desktop.
      </p>
      <div className="mt-6">
        <GamesBrowser />
      </div>
      <div className="mt-10">
        <HouseAd slot="leaderboard" />
      </div>
    </div>
  );
}
