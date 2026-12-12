import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { treatmentLinks } from "@/config/navigation";

const field =
  "mt-1 w-full border-b border-line bg-transparent py-2 text-base text-espresso-900";

/** Option 2: a real treatment moment with a booking bar. */
export function TreatmentHero() {
  return (
    <section className="bg-cream">
      <div className="relative h-[max(28rem,calc(100svh-17rem))] overflow-hidden">
        <Image
          src="/images/preview/facial.jpg"
          alt="Client resting with eyes closed during a facial treatment"
          fill
          sizes="100vw"
          loading="eager"
          className="settle object-cover object-[60%_45%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-espresso-950/70 via-espresso-950/20 to-transparent" />
        <Container className="relative flex h-full items-end pb-24">
          <div className="fade-up max-w-xl text-ivory">
            <h1 className="text-5xl leading-[1.04] font-medium sm:text-7xl">
              An hour that is entirely yours.
            </h1>
            <p className="mt-5 max-w-md leading-8 text-ivory/90">
              Facials, massage and skin therapy at MadeBeauty Spa. Lie back, we
              will take it from here.
            </p>
          </div>
        </Container>
      </div>

      <Container className="relative -mt-12 pb-10">
        <form
          action="/book"
          className="fade-up grid gap-6 bg-ivory p-6 shadow-soft sm:p-8 md:grid-cols-[1.3fr_1fr_auto] md:items-end"
        >
          <label className="text-sm text-muted">
            What would you like?
            <select name="service" className={field}>
              {treatmentLinks.map((link) => (
                <option key={link.href}>{link.label}</option>
              ))}
            </select>
          </label>
          <label className="text-sm text-muted">
            Preferred day
            <input type="date" name="date" className={field} />
          </label>
          <Button type="submit">Check availability</Button>
        </form>
      </Container>
    </section>
  );
}
