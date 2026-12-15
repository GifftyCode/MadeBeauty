import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { getFeaturedProducts } from "@/lib/products";
import { formatNaira } from "@/lib/money";

export async function FeaturedProducts() {
  const featuredProducts = await getFeaturedProducts();
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Skincare" accent="Favourites" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Keep the glow going at home with the everyday essentials we suggest
            most.
          </p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <li key={product.slug}>
              <Reveal delay={index * 120}>
                <article className="group relative text-center">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-cream">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(min-width: 64rem) 18rem, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-5 text-xs tracking-[0.18em] text-muted uppercase">
                    {product.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-balance text-espresso-900 sm:text-2xl">
                    <Link href="/shop" className="after:absolute after:inset-0">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-2 font-semibold text-clay-700">
                    {formatNaira(product.price)}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <ButtonLink href="/shop">Shop all products</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
