import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";
import { FlameIcon } from "@/components/icons";
import { trendingGames } from "@/lib/collections";

export const metadata: Metadata = {
  title: "Trending Games - Most Played This Week",
  description:
    "The trending free games everyone is playing on KhelDuniya this week. Instant browser play on phone and desktop, no download needed.",
  alternates: { canonical: "/trending" },
  openGraph: {
    title: "Trending Games on KhelDuniya",
    description: "What everyone is playing this week, free in your browser."
  }
};

export default function TrendingPage() {
  return (
    <CollectionPage
      title="Trending now"
      subtitle="What everyone is playing this week, ranked by total plays. Tap a game and it starts instantly - no download, no install."
      icon={<FlameIcon className="h-7 w-7" />}
      iconClass="from-orange-500 to-rose-600"
      path="/trending"
      games={trendingGames()}
      rankBadges
    />
  );
}
