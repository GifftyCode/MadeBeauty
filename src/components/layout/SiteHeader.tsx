import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { LogoMark } from "@/components/brand/LogoMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingHref, primaryNav, type NavLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { MobileMenu } from "./MobileMenu";
import { NavLinkItem } from "./NavLinkItem";
import { TopBar } from "./TopBar";

function NavList({ links }: { links: NavLink[] }) {
  return (
    <ul className="flex items-center gap-9">
      {links.map((link) => (
        <li key={link.href}>
          <NavLinkItem
            href={link.href}
            className="relative py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform after:duration-300 hover:text-champagne hover:after:scale-x-100 aria-[current=page]:text-champagne aria-[current=page]:after:scale-x-100"
          >
            {link.label}
          </NavLinkItem>
        </li>
      ))}
    </ul>
  );
}

/** Centred crest that hangs from the top bar, as in the design reference. */
function LogoTab() {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className="logo-tab relative -mt-11 flex h-[7.75rem] w-60 flex-col items-center justify-end self-start rounded-b-[2rem] bg-clay-700 pb-2.5 text-ivory"
    >
      <LogoMark className="h-7 w-auto" />
      <span className="mt-1 font-display text-xl leading-none font-semibold tracking-[0.12em] uppercase">
        MadeBeauty
      </span>
      <span className="mt-1 pl-[0.55em] text-[0.65rem] leading-none font-medium tracking-[0.55em] uppercase">
        Spa
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    // On desktop the contact strip scrolls away and the navigation stays.
    <header className="sticky top-0 z-50 xl:-top-11">
      <TopBar />
      <div className="bg-espresso-900 text-ivory shadow-soft">
        <Container className="flex h-20 items-center justify-between xl:hidden">
          <Link href="/" aria-label={`${siteConfig.name} home`}>
            <Logo tone="light" />
          </Link>
          <MobileMenu />
        </Container>

        <Container className="hidden h-[5.75rem] grid-cols-[1fr_auto_1fr] items-center xl:grid">
          <nav aria-label="Primary">
            <NavList links={primaryNav.left} />
          </nav>
          <LogoTab />
          <div className="flex items-center justify-end gap-10">
            <nav aria-label="Secondary">
              <NavList links={primaryNav.right} />
            </nav>
            <ButtonLink href={bookingHref}>Book now</ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
