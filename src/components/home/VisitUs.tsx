import Image from "next/image";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { siteConfig } from "@/config/site";

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.name}, ${siteConfig.address}`,
)}`;

export function VisitUs() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative mx-auto aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-[3rem_1.25rem]">
          <Image
            src="/images/hero/spa-robe.jpg"
            alt="Guest relaxing in a white spa robe"
            fill
            sizes="(min-width: 64rem) 36rem, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </Reveal>

        <Reveal delay={150}>
          <ScriptHeading lead="Come &" accent="Visit" />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            <li className="flex gap-4 py-4">
              <PinIcon className="mt-1 shrink-0 text-clay-700" />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex gap-4 py-4">
              <ClockIcon className="mt-1 shrink-0 text-clay-700" />
              <span>{siteConfig.hours}</span>
            </li>
            <li className="flex gap-4 py-4">
              <PhoneIcon className="mt-1 shrink-0 text-clay-700" />
              <span className="flex flex-wrap gap-x-5">
                {siteConfig.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="hover:text-clay-700"
                  >
                    {phone.label}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-4 py-4">
              <MailIcon className="mt-1 shrink-0 text-clay-700" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="break-all hover:text-clay-700"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <ButtonLink href={directions} target="_blank" rel="noreferrer">
              Get directions
            </ButtonLink>
            <SocialLinks itemClassName="border border-line text-clay-800 hover:bg-clay-700 hover:text-ivory" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
