import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginClient } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to KhelDuniya to keep your favorites, ratings and developer games in one place.",
  robots: { index: false, follow: true }
};

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="py-14 text-center text-sm text-muted">Loading...</p>}>
      <LoginClient />
    </Suspense>
  );
}
