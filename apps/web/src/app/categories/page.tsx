import type { Metadata } from "next";
import CategoryCards from "@/components/CategoryCards";
import ExplorePages from "@/components/ExplorePages";
import HouseAd from "@/components/HouseAd";
import PageHeader from "@/components/PageHeader";
import { GridIcon } from "@/components/icons";
import { categories, games } from "@/lib/games";

export const metadata: Metadata = {
  title: "Game Categories - Puzzle, Arcade, Racing and More",
  description:
    "Browse free online games by category on KhelDuniya: puzzle, arcade, racing, board and casual games that play instantly in your browser, no download needed.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "Game Categories on KhelDuniya",
    description: "Puzzle, arcade, racing, board and casual free games, ready in one tap."
  }
};

export default function CategoriesPage() {
  return (
    <div className="py-6">
      <PageHeader
        title="Game categories"
        subtitle="Pick a mood and jump in. Every category has its own page of free games that run instantly on phone, tablet and desktop."
        icon={<GridIcon className="h-7 w-7" />}
        iconClass="from-fuchsia-600 to-violet-600"
        crumbs={[{ label: "Categories" }]}
        path="/categories"
      >
        <p className="mt-4">
          <span className="chip text-white">{categories.length} categories - {games.length} free games</span>
        </p>
      </PageHeader>

      <div className="mt-6">
        <CategoryCards detailed />
      </div>

      <div className="mt-10">
        <HouseAd slot="leaderboard" />
      </div>

      <div className="mt-12">
        <ExplorePages exclude="/categories" heading="More pages to explore" />
      </div>
    </div>
  );
}
