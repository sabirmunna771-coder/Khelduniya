import type { Metadata } from "next";
import ProfileClient from "@/components/auth/ProfileClient";

export const metadata: Metadata = {
  title: "Your Profile",
  description: "Your KhelDuniya account, favorites, ratings and developer games.",
  robots: { index: false, follow: true }
};

export default function ProfilePage() {
  return <ProfileClient />;
}
