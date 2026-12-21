import type { Metadata } from "next";
import { ForgotPasswordClient } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Reset your KhelDuniya account password.",
  robots: { index: false, follow: true }
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
