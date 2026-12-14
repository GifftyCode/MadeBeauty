import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { spaces } from "@/config/about";
import { bookingHref } from "@/config/navigation";

export function Spaces() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Our" accent="Space" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Quiet treatment rooms, soft light and clean linen, so you can switch
            off from the moment you arrive.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-3">
          {spaces.map((space, index) => (
            <li key={space.image} className={index === 1 ? "sm:mt-10" : ""}>
              <Reveal delay={index * 120}>
                <figure className="group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem_1.25rem]">
                    <Image
                      src={space.image}
                      alt={space.alt}
                      fill
                      sizes="(min-width: 40rem) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-4 text-center font-display text-xl text-espresso-900">
                    {space.caption}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <ButtonLink href={bookingHref}>Book your visit</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
