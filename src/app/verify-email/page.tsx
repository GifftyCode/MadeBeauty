import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { confirmEmail } from "@/app/actions/recovery";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";
import { isAuthTokenValid } from "@/lib/auth-tokens";

export const metadata: Metadata = { title: "Confirm Email", robots: { index: false } };

export default function Page({ searchParams }: PageProps<"/verify-email">) {
  return (
    <AuthShell lead="Confirm your" accent="Email" text="One quick step.">
      <Suspense fallback={<p className="text-muted">Checking your link…</p>}>
        <Body searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function Body({ searchParams }: Pick<PageProps<"/verify-email">, "searchParams">) {
  const query = await searchParams;
  if (query.status === "done") {
    return (
      <p role="status" className="text-espresso-900">
        Thank you, your email is confirmed.{" "}
        <Link href="/account" className="font-semibold text-clay-800 underline">
          Go to your account
        </Link>
      </p>
    );
  }
  const token = typeof query.token === "string" ? query.token : "";
  if (query.status === "invalid" || !token || !(await isAuthTokenValid(token, "VERIFY_EMAIL"))) {
    return (
      <p className="text-espresso-900">
        This link has expired or was already used.{" "}
        <Link href="/account" className="font-semibold text-clay-800 underline">
          Sign in to get a new one
        </Link>
        .
      </p>
    );
  }
  return (
    <form action={confirmEmail} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <Button type="submit">Confirm my email</Button>
    </form>
  );
}
