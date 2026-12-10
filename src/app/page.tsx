import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Temporary brand preview for sign-off. Replaced by the real homepage next.
const swatches = [
  ["Espresso", "bg-espresso-900"],
  ["Clay", "bg-clay-500"],
  ["Deep clay", "bg-clay-700"],
  ["Champagne", "bg-champagne"],
  ["Blush", "bg-blush"],
  ["Cream", "bg-cream"],
] as const;

export default function Home() {
  return (
    <main>
      <section className="bg-espresso-900 py-24 text-center">
        <Logo tone="light" layout="stacked" />
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Luxury beauty & wellness"
            title="Where calm care meets visible radiance"
            description="Thoughtful treatments, skilled hands and a quiet space designed around you."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/">Book an appointment</ButtonLink>
            <ButtonLink href="/" variant="outline">
              Explore treatments
            </ButtonLink>
            <ButtonLink href="/" variant="dark">
              Shop products
            </ButtonLink>
          </div>
          <ul className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {swatches.map(([name, color]) => (
              <li key={name} className="text-center text-sm text-muted">
                <span className={`block h-24 border border-line ${color}`} />
                <span className="mt-2 block">{name}</span>
              </li>
            ))}
          </ul>
          <div className="mt-16 flex justify-center">
            <Logo />
          </div>
        </Container>
      </section>
    </main>
  );
}
