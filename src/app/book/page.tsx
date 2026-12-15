import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/book/BookingForm";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { siteConfig } from "@/config/site";
import { getCatalogue } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request an appointment at MadeBeauty Spa & Skin Clinic. Choose a treatment and a time that suits you, and we will confirm.",
};

const steps = [
  "Choose your treatment and a day that suits you.",
  "Send the request on WhatsApp or by email.",
  "We reply to confirm your time and answer any questions.",
];

export default async function BookPage() {
  const catalogue = await getCatalogue();
  return (
    <>
      <PageHero
        crumb="Book"
        lead="Book Your"
        accent="Visit"
        text="Tell us what you would like and when. We will confirm a time with you."
        image="/images/hero/massage.jpg"
        alt="Guest receiving a relaxing back massage"
      />

      <section className="bg-cream py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <ScriptHeading lead="Request an" accent="Appointment" />
            <div className="mt-8">
              <Suspense>
                <BookingForm catalogue={catalogue} />
              </Suspense>
            </div>
          </Reveal>

          <Reveal
            delay={150}
            className="self-start rounded-[2rem] bg-espresso-900 p-8 text-ivory shadow-soft sm:p-10"
          >
            <h2 className="font-display text-4xl font-semibold">
              How it works
            </h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-clay-700 text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="leading-7">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="mt-8 border-t border-white/15 pt-6 text-xs tracking-[0.18em] text-champagne uppercase">
              Opening hours
            </h3>
            <p className="mt-3">{siteConfig.hours}</p>
            <p className="text-ivory/70">Closed on Sundays</p>

            <h3 className="mt-8 border-t border-white/15 pt-6 text-xs tracking-[0.18em] text-champagne uppercase">
              Prefer to talk?
            </h3>
            <ul className="mt-3 space-y-1">
              {siteConfig.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="hover:text-champagne">
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
