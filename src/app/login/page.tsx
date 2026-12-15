import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { RedirectIfSignedIn } from "@/components/auth/RedirectIfSignedIn";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false },
};

export default function Page() {
  return (
    <AuthShell
      lead="Welcome"
      accent="Back"
      text="Sign in to manage your details."
    >
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      <LoginForm />
    </AuthShell>
  );
}
