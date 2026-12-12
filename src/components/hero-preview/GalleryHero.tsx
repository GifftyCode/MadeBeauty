import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/config/navigation";
import { cn } from "@/lib/cn";

const panels = [
  {
    title: "Skin clinic",
    image: "/images/preview/mask.jpg",
    alt: "Therapist applying a green face mask to a client",
    href: "/services#skin-facials",
  },
  {
    title: "Spa rituals",
    image: "/images/hero/spa-robe.jpg",
    alt: "Smiling woman in a white robe and towel holding a cup",
    href: "/services#spa-relaxation",
  },
  {
    title: "Massage therapy",
    image: "/images/hero/hot-stone.jpg",
    alt: "Therapist placing warm stones on a guest's back",
    href: "/services#spa-relaxation",
  },
];

/** Option 3: centred headline above three treatment photographs. */
export function GalleryHero() {
  return (
    <section className="bg-ivory pt-14 pb-16">
      <Container className="text-center">
        <h1 className="fade-up mx-auto max-w-4xl text-5xl leading-[1.05] font-medium text-espresso-900 sm:text-7xl">
          Care for your skin, your body and your smile.
        </h1>
        <div className="fade-up mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href={bookingHref} variant="dark">
            Book an appointment
          </ButtonLink>
          <ButtonLink href="/services" variant="outline">
            View treatments
          </ButtonLink>
        </div>

        <ul className="mt-12 grid items-end gap-5 sm:grid-cols-3">
          {panels.map((panel, index) => (
            <li
              key={panel.title}
              className="fade-up"
              style={{ animationDelay: `${300 + index * 180}ms` }}
            >
              <Link href={panel.href} className="group block text-left">
                <span
                  className={cn(
                    "relative block overflow-hidden",
                    index === 1 ? "h-[30rem]" : "h-[24rem]",
                  )}
                >
                  <Image
                    src={panel.image}
                    alt={panel.alt}
                    fill
                    sizes="(min-width: 40rem) 33vw, 100vw"
                    loading="eager"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </span>
                <span className="mt-4 flex items-center justify-between border-b border-line pb-3 font-display text-2xl">
                  {panel.title}
                  <span
                    aria-hidden="true"
                    className="text-clay-700 transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
