import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Faqs } from "@/components/home/Faqs";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Call, message or visit MadeBeauty Spa & Skin Clinic. Find our phone numbers, WhatsApp, email, opening hours and directions.",
};

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.name}, ${siteConfig.address}`,
)}`;

const channels = [
  {
    title: "Call us",
    text: siteConfig.phones[0].label,
    href: siteConfig.phones[0].href,
    Icon: PhoneIcon,
  },
  {
    title: "WhatsApp",
    text: "Chat with us",
    href: siteConfig.whatsapp,
    Icon: WhatsAppIcon,
    external: true,
  },
  {
    title: "Email",
    text: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    Icon: MailIcon,
  },
  {
    title: "Visit",
    text: siteConfig.address,
    href: directions,
    Icon: PinIcon,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        lead="Say"
        accent="Hello"
        text="Questions, bookings or product orders: reach us whichever way is easiest for you."
        image="/images/hero/spa-robe.jpg"
        alt="Guest relaxing in a white spa robe"
      />

      <section className="bg-white py-16">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ title, text, href, Icon, external }, index) => (
              <li key={title}>
                <Reveal delay={index * 100} className="h-full">
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noreferrer" })}
                    className="group flex h-full flex-col items-center rounded-[2rem] border border-line p-8 text-center transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-soft"
                  >
                    <span className="grid size-16 place-items-center rounded-full bg-blush text-clay-700 transition-colors group-hover:bg-clay-700 group-hover:text-ivory">
                      <Icon width="26" height="26" />
                    </span>
                    <span className="mt-4 font-display text-2xl font-semibold text-espresso-900">
                      {title}
                    </span>
                    <span className="mt-1 text-sm break-all text-muted">
                      {text}
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <ScriptHeading lead="Send a" accent="Message" />
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal
            delay={150}
            className="self-start rounded-[2rem] bg-espresso-900 p-8 text-ivory shadow-soft sm:p-10"
          >
            <h2 className="font-display text-4xl font-semibold">
              Opening hours
            </h2>
            <p className="mt-4 text-lg">{siteConfig.hours}</p>
            <p className="text-ivory/70">Closed on Sundays</p>

            <h3 className="mt-8 border-t border-white/15 pt-6 text-xs tracking-[0.18em] text-champagne uppercase">
              Phone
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

            <div className="mt-8">
              <ButtonLink
                href={directions}
                target="_blank"
                rel="noreferrer"
                variant="light"
              >
                Get directions
              </ButtonLink>
            </div>
            <SocialLinks
              className="mt-6"
              itemClassName="border border-white/25 hover:bg-clay-700"
            />
          </Reveal>
        </Container>
      </section>

      <Faqs />
    </>
  );
}
