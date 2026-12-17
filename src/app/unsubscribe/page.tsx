import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { unsubscribe } from "@/app/actions/newsletter";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false } };

export default function Page({ searchParams }: PageProps<"/unsubscribe">) {
  return (
    <AuthShell lead="Our" accent="Newsletter" text="You decide what lands in your inbox.">
      <Suspense fallback={<p className="text-muted">One moment…</p>}>
        <Body searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function Body({ searchParams }: Pick<PageProps<"/unsubscribe">, "searchParams">) {
  const query = await searchParams;
  if (query.status === "done") {
    return (
      <p role="status" className="text-espresso-900">
        You have been unsubscribed. You are always welcome back.
      </p>
    );
  }
  const token = typeof query.token === "string" ? query.token : "";
  if (!token) {
    return (
      <p className="text-espresso-900">
        Please use the unsubscribe link from one of our emails, or{" "}
        <Link href="/contact" className="font-semibold text-clay-800 underline">
          contact us
        </Link>{" "}
        and we will take you off the list.
      </p>
    );
  }
  return (
    <form action={unsubscribe} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <p className="text-espresso-900">Would you like to stop receiving our newsletter?</p>
      <Button type="submit">Unsubscribe</Button>
    </form>
  );
}
