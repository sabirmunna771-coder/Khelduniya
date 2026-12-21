import type { Metadata } from "next";
import { Suspense } from "react";
import SubmitClient from "@/components/developer/SubmitClient";

export const metadata: Metadata = {
  title: "Submit Your Game",
  description: "Submit your HTML5 game to KhelDuniya for QA review and test launch.",
  robots: { index: false, follow: true }
};

export default function SubmitPage() {
  return (
    <Suspense fallback={<p className="py-14 text-center text-sm text-muted">Loading...</p>}>
      <SubmitClient />
    </Suspense>
  );
}
