import type { Metadata } from "next";
import { Suspense } from "react";
import SearchClient from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Search Free Games",
  description: "Search free browser games on KhelDuniya by title, category or tag. Instant play, no download.",
  robots: { index: false, follow: true }
};

export default function SearchPage() {
  return (
    <div className="py-6">
      <Suspense fallback={<p className="text-sm text-muted">Loading search...</p>}>
        <SearchClient />
      </Suspense>
    </div>
  );
}
