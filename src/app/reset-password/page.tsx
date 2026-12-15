import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/RecoveryForms";
import { isAuthTokenValid } from "@/lib/auth-tokens";

export const metadata: Metadata = { title: "Reset Password", robots: { index: false } };

export default function Page({ searchParams }: PageProps<"/reset-password">) {
  return (
    <AuthShell lead="Choose a new" accent="Password" text="Pick something you have not used before.">
      <Suspense fallback={<p className="text-muted">Checking your link…</p>}>
        <Form searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function Form({ searchParams }: Pick<PageProps<"/reset-password">, "searchParams">) {
  const raw = (await searchParams).token;
  const token = typeof raw === "string" ? raw : "";
  if (!token || !(await isAuthTokenValid(token, "RESET_PASSWORD"))) {
    return (
      <p className="text-espresso-900">
        This link has expired or was already used.{" "}
        <Link href="/forgot-password" className="font-semibold text-clay-800 underline">
          Ask for a new one
        </Link>
        .
      </p>
    );
  }
  return <ResetPasswordForm token={token} />;
}
