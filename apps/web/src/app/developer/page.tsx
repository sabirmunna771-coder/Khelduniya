import type { Metadata } from "next";
import DeveloperHomeClient from "@/components/developer/DeveloperHomeClient";

export const metadata: Metadata = {
  title: "Developer Portal - Publish Your HTML5 Game",
  description:
    "Publish your HTML5 game on KhelDuniya: submit a ZIP build, pass QA, test-launch to real players and grow to full launch.",
  alternates: { canonical: "/developer" }
};

export default function DeveloperPage() {
  return <DeveloperHomeClient />;
}
