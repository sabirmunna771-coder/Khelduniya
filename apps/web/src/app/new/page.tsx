import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";
import { SparkleIcon } from "@/components/icons";
import { newGames } from "@/lib/collections";

export const metadata: Metadata = {
  title: "New Games - Fresh Arrivals",
  description:
    "The newest free games on KhelDuniya, freshest first. Play instantly in your browser on phone and desktop, no download needed.",
  alternates: { canonical: "/new" },
  openGraph: {
    title: "New Games on KhelDuniya",
    description: "Fresh arrivals, free to play in your browser."
  }
};

export default function NewGamesPage() {
  return (
    <CollectionPage
      title="New games"
      subtitle="Fresh arrivals on KhelDuniya, newest first. New games are added regularly, so check back for your next favourite."
      icon={<SparkleIcon className="h-7 w-7" />}
      iconClass="from-amber-500 to-orange-600"
      path="/new"
      games={newGames()}
    />
  );
}
