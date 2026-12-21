import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";
import { BoltIcon } from "@/components/icons";
import { playableGames } from "@/lib/collections";

export const metadata: Metadata = {
  title: "Playable Now - Instant Free Browser Games",
  description:
    "Games you can play right this second on KhelDuniya. No download, no install - tap and play free in your browser on phone or desktop.",
  alternates: { canonical: "/playable" },
  openGraph: {
    title: "Playable Now on KhelDuniya",
    description: "Tap and play instantly, free in your browser."
  }
};

export default function PlayablePage() {
  return (
    <CollectionPage
      title="Playable right now"
      subtitle="These games run in your browser today. Tap one, press play, and you are in - the rest of the catalogue is being prepared and joins this page as each build lands."
      icon={<BoltIcon className="h-7 w-7" />}
      iconClass="from-emerald-500 to-teal-500"
      path="/playable"
      games={playableGames()}
    />
  );
}
