import type { Metadata } from "next";
import GameDetailClient from "@/components/developer/GameDetailClient";

export const metadata: Metadata = {
  title: "Submission Details - Developer Portal",
  description: "QA checklist, timeline and pipeline status for your KhelDuniya game submission.",
  robots: { index: false, follow: true }
};

export default async function DeveloperGameDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GameDetailClient id={id} />;
}
