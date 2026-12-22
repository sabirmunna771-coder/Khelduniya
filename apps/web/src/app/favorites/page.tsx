import type { Metadata } from "next";
import LibraryClient from "@/components/LibraryClient";

export const metadata: Metadata = {
  title: "Your Favorite Games",
  description: "Your favorite free games on KhelDuniya, saved on this device.",
  robots: { index: false, follow: true }
};

export default function FavoritesPage() {
  return (
    <div className="py-4">
      <h1 className="text-xl font-bold text-white">Your favorites</h1>
      <p className="mt-2 text-sm text-muted">Saved on this device. Sign in to keep your account and developer games together; cloud sync arrives with the API launch.</p>
      <LibraryClient mode="favorites" />
    </div>
  );
}
