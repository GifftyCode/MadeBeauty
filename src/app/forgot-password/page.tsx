import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/RecoveryForms";

export const metadata: Metadata = { title: "Forgot Password", robots: { index: false } };

export default function Page() {
  return (
    <AuthShell lead="Forgot your" accent="Password?" text="Enter your email and we will send you a link to choose a new one.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
