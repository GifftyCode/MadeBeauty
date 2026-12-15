import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";

type AuthShellProps = {
  lead: string;
  accent: string;
  text: string;
  children: ReactNode;
};

/** Photo beside the form on desktop, form alone on phones. */
export function AuthShell({ lead, accent, text, children }: AuthShellProps) {
  return (
    <section className="bg-cream py-12 lg:py-20">
      <Container>
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2.5rem] bg-white shadow-sm lg:grid-cols-2">
          <div className="relative hidden min-h-full lg:block">
            <Image
              src="/images/about/welcome.jpg"
              alt=""
              fill
              sizes="(min-width: 64rem) 32rem, 1px"
              className="object-cover"
            />
          </div>
          <div className="px-6 py-10 sm:px-12">
            <ScriptHeading as="h1" lead={lead} accent={accent} />
            <p className="mt-4 mb-8 text-muted">{text}</p>
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
