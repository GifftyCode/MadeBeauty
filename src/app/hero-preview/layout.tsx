import type { Metadata } from "next";
import { NavLinkItem } from "@/components/layout/NavLinkItem";

// Temporary page for choosing a hero design. Delete once one is picked.
export const metadata: Metadata = {
  title: "Hero options",
  robots: { index: false, follow: false },
};

const options = ["Blush studio", "Treatment room", "Gallery"];

export default function HeroPreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <nav
        aria-label="Hero options"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full bg-espresso-950 p-1.5 text-sm whitespace-nowrap text-ivory shadow-soft"
      >
        {options.map((name, index) => (
          <NavLinkItem
            key={name}
            href={`/hero-preview/${index + 1}`}
            className="rounded-full px-4 py-2 aria-[current=page]:bg-champagne aria-[current=page]:text-espresso-900"
          >
            {index + 1}
            <span className="hidden sm:inline">. {name}</span>
          </NavLinkItem>
        ))}
      </nav>
    </>
  );
}
