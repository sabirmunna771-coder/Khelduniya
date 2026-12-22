import type { Metadata } from "next";
import ExplorePages from "@/components/ExplorePages";
import GamesBrowser from "@/components/GamesBrowser";
import HouseAd from "@/components/HouseAd";
import PageHeader from "@/components/PageHeader";
import { GamepadIcon } from "@/components/icons";
import { games } from "@/lib/games";

export const metadata: Metadata = {
  title: "All Free Online Games",
  description:
    "Browse every free game on KhelDuniya. Puzzle, arcade, racing, board and casual games that play instantly in your browser, no download needed.",
  alternates: { canonical: "/games" },
  openGraph: {
    title: "All Free Games on KhelDuniya",
    description: "Every game in the catalogue, free in your browser."
  }
};

export default function GamesPage() {
  return (
    <div className="py-4">
      <PageHeader
        title="All free games"
        subtitle="Every game on KhelDuniya is free and runs in your browser. Filter by category, sort by popularity or rating, and tap a game to play instantly on phone or desktop."
        icon={<GamepadIcon className="h-7 w-7" />}
        crumbs={[{ label: "All Games" }]}
        path="/games"
      >
        <p className="mt-4">
          <span className="chip !bg-white/[0.07]">{games.length} free games - no download</span>
        </p>
      </PageHeader>
      <div className="mt-6">
        <GamesBrowser />
      </div>
      <div className="mt-8">
        <HouseAd slot="leaderboard" />
      </div>
      <div className="mt-8">
        <ExplorePages exclude="/games" heading="More pages to explore" />
      </div>
    </div>
  );
}
