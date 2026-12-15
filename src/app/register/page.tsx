import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { RedirectIfSignedIn } from "@/components/auth/RedirectIfSignedIn";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create an Account",
  robots: { index: false },
};

export default function Page() {
  return (
    <AuthShell
      lead="Join"
      accent="MadeBeauty"
      text="One account for your details, visits and orders."
    >
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      <RegisterForm />
    </AuthShell>
  );
}
