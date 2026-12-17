import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Account deleted", robots: { index: false } };

export default function Page() {
  return (
    <Container className="py-28 text-center">
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        Your account has been deleted
      </h1>
      <p className="mx-auto mt-5 max-w-lg leading-8 text-muted">
        Your personal details have been removed from our records, and we have
        emailed you to confirm. You are always welcome back.
      </p>
      <ButtonLink href="/" className="mt-10">
        Back to home
      </ButtonLink>
    </Container>
  );
}
