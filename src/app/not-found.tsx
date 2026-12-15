import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <SectionHeading
        eyebrow="Page not found"
        title="We could not find that page"
        description="The page may have moved, or the address may be mistyped. Let us take you somewhere calm."
      />
      <ButtonLink href="/" className="mt-10">
        Back to home
      </ButtonLink>
    </Container>
  );
}
