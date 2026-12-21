import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterClient } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a free KhelDuniya account for favorites, ratings and publishing your own HTML5 games.",
  alternates: { canonical: "/register" }
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="py-14 text-center text-sm text-muted">Loading...</p>}>
      <RegisterClient />
    </Suspense>
  );
}
