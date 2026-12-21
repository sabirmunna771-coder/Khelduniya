import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";
import { TrophyIcon } from "@/components/icons";
import { popularGames } from "@/lib/collections";

export const metadata: Metadata = {
  title: "Most Popular Games - Highest Rated",
  description:
    "The most popular free games on KhelDuniya, ranked by player ratings. Instant browser play on phone and desktop, no download needed.",
  alternates: { canonical: "/popular" },
  openGraph: {
    title: "Most Popular Games on KhelDuniya",
    description: "Highest rated by our players, free in your browser."
  }
};

export default function PopularPage() {
  return (
    <CollectionPage
      title="Most popular"
      subtitle="Highest rated by our players. If you only try a few games today, start with these crowd favourites."
      icon={<TrophyIcon className="h-7 w-7" />}
      iconClass="from-yellow-500 to-amber-600"
      path="/popular"
      games={popularGames()}
      rankBadges
    />
  );
}
