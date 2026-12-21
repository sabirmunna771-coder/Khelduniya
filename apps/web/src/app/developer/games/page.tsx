import type { Metadata } from "next";
import GamesClient from "@/components/developer/GamesClient";

export const metadata: Metadata = {
  title: "My Games - Developer Portal",
  description: "Track your KhelDuniya game submissions from draft to QA, test launch and full launch.",
  robots: { index: false, follow: true }
};

export default function DeveloperGamesPage() {
  return <GamesClient />;
}
