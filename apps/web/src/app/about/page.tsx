import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "About KhelDuniya",
  description: "KhelDuniya is a free browser games portal. Learn who we are and what we are building."
};

export default function AboutPage() {
  return (
    <LegalPage
      title="About KhelDuniya"
      intro="KhelDuniya means the world of games. We are building a free browser games portal where anyone can tap a game and play instantly - no downloads, no installs, no account needed."
      sections={[
        {
          heading: "What we do",
          body: "We publish original casual games first, including Triple Tile, Parking Jam, Wool Connect, Sweet Pop, Bubble Shooter and Water Color Sort, and we are building a developer platform so indie creators can publish HTML5 games, reach players and earn revenue from advertising."
        },
        {
          heading: "Our rules",
          body: "Only original or properly licensed games. Family-friendly content. Ads at natural breaks only, never during active gameplay. Player experience first, always."
        },
        {
          heading: "Where we are",
          body: "KhelDuniya is being built in Pakistan for players everywhere. Poori duniya ke games, ek hi jagah."
        }
      ]}
    />
  );
}
