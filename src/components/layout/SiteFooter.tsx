import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import {
  allNavLinks,
  bookingHref,
  legalLinks,
  treatmentLinks,
  type NavLink,
} from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { CopyrightYear } from "./CopyrightYear";
import { SocialLinks } from "./SocialLinks";

const headingClasses =
  "font-sans text-xs font-semibold tracking-[0.25em] text-champagne uppercase";

function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className={headingClasses}>{title}</h2>
      <ul className="mt-6 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-champagne"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-espresso-950 text-sm text-blush/80">
      <Container className="flex flex-col items-start justify-between gap-8 border-b border-ivory/10 py-14 lg:flex-row lg:items-center">
        <div>
          <p className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
            Your moment of <em className="text-champagne">calm</em> is waiting.
          </p>
          <p className="mt-3 max-w-xl leading-7">
            Reserve a treatment or speak with us about what your skin and body
            need.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href={bookingHref} variant="light">
            Book an appointment
          </ButtonLink>
          <ButtonLink href="/contact" className="border border-clay-500/60">
            Ask a question
          </ButtonLink>
        </div>
      </Container>

      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-xs leading-7">{siteConfig.description}</p>
          <SocialLinks
            className="mt-6"
            itemClassName="border border-ivory/20 text-ivory hover:border-champagne hover:text-champagne"
          />
        </div>
        <LinkColumn title="Explore" links={allNavLinks} />
        <LinkColumn title="Treatments" links={treatmentLinks} />
        <div>
          <h2 className={headingClasses}>Visit us</h2>
          <address className="mt-6 space-y-4 not-italic [&_svg]:mt-0.5 [&_svg]:shrink-0 [&_svg]:text-champagne">
            <p className="flex gap-3">
              <PinIcon />
              {siteConfig.address}
            </p>
            <p className="flex gap-3">
              <ClockIcon />
              {siteConfig.hours}
            </p>
            <div className="flex gap-3">
              <PhoneIcon />
              <ul className="space-y-1">
                {siteConfig.phones.map((phone) => (
                  <li key={phone.href}>
                    <a
                      href={phone.href}
                      className="inline-flex min-h-6 items-center hover:text-champagne"
                    >
                      {phone.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="flex gap-3">
              <MailIcon />
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-6 items-center break-all hover:text-champagne"
              >
                {siteConfig.email}
              </a>
            </p>
          </address>
        </div>
      </Container>

      <p
        aria-hidden="true"
        className="pointer-events-none text-center font-display pb-[3.5vw] text-[16.5vw] leading-[0.9] font-semibold whitespace-nowrap text-ivory/[0.04] select-none"
      >
        MadeBeauty
      </p>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs md:flex-row">
          <p>
            © <CopyrightYear /> {siteConfig.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-6">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-champagne">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
