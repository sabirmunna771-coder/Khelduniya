import type { Metadata } from "next";
import LibraryClient from "@/components/LibraryClient";

export const metadata: Metadata = {
  title: "Recently Played Games",
  description: "Games you played recently on KhelDuniya, saved on this device.",
  robots: { index: false, follow: true }
};

export default function RecentPage() {
  return (
    <div className="py-6">
      <h1 className="heading-3d font-heading text-4xl font-black tracking-tight text-white">Recently played</h1>
      <p className="mt-2 text-sm text-muted">Jump straight back into your last games. Saved on this device.</p>
      <LibraryClient mode="recent" />
    </div>
  );
}
