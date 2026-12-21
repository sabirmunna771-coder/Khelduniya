import type { Metadata } from "next";
import LibraryClient from "@/components/LibraryClient";

export const metadata: Metadata = {
  title: "Your Favorite Games",
  description: "Your favorite free games on KhelDuniya, saved on this device.",
  robots: { index: false, follow: true }
};

export default function FavoritesPage() {
  return (
    <div className="py-6">
      <h1 className="heading-3d font-heading text-4xl font-black tracking-tight text-white">Your favorites</h1>
      <p className="mt-2 text-sm text-muted">Saved on this device. Sign in to keep your account and developer games together; cloud sync arrives with the API launch.</p>
      <LibraryClient mode="favorites" />
    </div>
  );
}
