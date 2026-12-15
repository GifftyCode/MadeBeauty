import Link from "next/link";
import { CartLink } from "@/components/cart/CartLink";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "./SocialLinks";

/** Desktop-only strip of contact details above the navigation. */
export function TopBar() {
  const [phone] = siteConfig.phones;

  return (
    <div className="hidden h-11 bg-clay-700 text-xs text-ivory xl:block">
      <Container className="flex h-full items-center justify-between">
        <ul className="flex items-center divide-x divide-ivory/25 [&>li]:flex [&>li]:items-center [&>li]:gap-2 [&>li]:px-4 [&>li:first-child]:pl-0">
          <li>
            <PhoneIcon />
            <a href={phone.href} className="inline-flex min-h-6 items-center hover:text-champagne">
              {phone.label}
            </a>
          </li>
          <li>
            <MailIcon />
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-6 items-center hover:text-champagne"
            >
              {siteConfig.email}
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-5">
          <p className="flex items-center gap-2">
            <ClockIcon />
            {siteConfig.hours}
          </p>
          <p className="flex items-center gap-2">
            <PinIcon />
            {siteConfig.address}
          </p>
          <Link href="/account" className="font-semibold hover:text-champagne">
            My account
          </Link>
          <CartLink className="inline-flex min-h-6 items-center font-semibold hover:text-champagne" />
          <SocialLinks itemClassName="size-7 hover:bg-ivory/15" />
        </div>
      </Container>
    </div>
  );
}
