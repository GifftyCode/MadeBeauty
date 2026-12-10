import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "./SocialLinks";

/** Desktop-only strip of contact details above the navigation. */
export function TopBar() {
  const [phone] = siteConfig.phones;

  return (
    <div className="hidden h-11 bg-cream text-xs text-muted xl:block">
      <Container className="flex h-full items-center justify-between">
        <ul className="flex items-center divide-x divide-line [&>li]:flex [&>li]:items-center [&>li]:gap-2 [&>li]:px-4 [&>li:first-child]:pl-0">
          <li>
            <PhoneIcon />
            <a href={phone.href} className="hover:text-clay-700">
              {phone.label}
            </a>
          </li>
          <li>
            <MailIcon />
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-clay-700"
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
          <SocialLinks itemClassName="size-7 hover:bg-blush" />
        </div>
      </Container>
    </div>
  );
}
