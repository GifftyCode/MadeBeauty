import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { serviceCategories } from "@/config/services";

export function FeaturedServices() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Our" accent="Services" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Skin, body and smile, all under one roof. Start with what is on your
            mind and we will guide you from there.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((service, index) => (
            <li key={service.id}>
              <Reveal delay={(index % 3) * 120}>
                <article className="group relative text-center">
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[3rem_1.25rem]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-espresso-900">
                    <Link
                      href={`/services#${service.id}`}
                      className="after:absolute after:inset-0"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-balance text-muted">
                    {service.text}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-4 inline-block border-b border-clay-700 pb-1 text-xs font-semibold tracking-[0.18em] text-clay-700 uppercase"
                  >
                    Explore{" "}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
