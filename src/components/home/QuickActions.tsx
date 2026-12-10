import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/config/navigation";

const actions = [
  {
    title: "Book an appointment",
    text: "Choose a treatment and a time that suits you.",
    href: bookingHref,
  },
  {
    title: "Explore treatments",
    text: "Spa, skin, body and smile care in one place.",
    href: "/services",
  },
  {
    title: "Shop products",
    text: "Take your glow home with curated skincare.",
    href: "/shop",
  },
  {
    title: "Book a consultation",
    text: "Not sure where to start? Let us guide you.",
    href: `${bookingHref}?type=consultation`,
  },
];

export function QuickActions() {
  return (
    <section aria-label="Quick actions" className="border-b border-line bg-cream">
      <Container className="grid sm:grid-cols-2 lg:grid-cols-4">
        {actions.map((action, index) => (
          <Reveal key={action.title} delay={index * 120}>
            <Link
              href={action.href}
              className="group relative flex h-full flex-col overflow-hidden p-8 transition-colors duration-500 hover:text-ivory"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full bg-espresso-900 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0"
              />
              <span className="relative font-display text-lg text-clay-700 italic group-hover:text-champagne group-focus-visible:text-champagne">
                0{index + 1}
              </span>
              <span className="relative mt-3 font-display text-2xl font-semibold group-focus-visible:text-ivory">
                {action.title}
              </span>
              <span className="relative mt-2 text-sm leading-6 text-muted group-hover:text-blush/80 group-focus-visible:text-blush/80">
                {action.text}
              </span>
              <span
                aria-hidden="true"
                className="relative mt-5 text-clay-700 transition-transform duration-300 group-hover:translate-x-2 group-hover:text-champagne"
              >
                →
              </span>
            </Link>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
