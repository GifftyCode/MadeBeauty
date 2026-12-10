import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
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
            className="relative py-2 text-[0.95rem] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-clay-700 after:transition-transform after:duration-300 hover:text-clay-700 hover:after:scale-x-100 aria-[current=page]:text-clay-700 aria-[current=page]:after:scale-x-100"
          >
            {link.label}
          </NavLinkItem>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  return (
    // On desktop the contact strip scrolls away and the navigation stays.
    <header className="sticky top-0 z-50 xl:-top-11">
      <TopBar />
      <div className="border-b border-line bg-ivory/95 text-espresso-900 backdrop-blur">
        <Container className="flex h-20 items-center justify-between xl:hidden">
          <Link href="/" aria-label={`${siteConfig.name} home`}>
            <Logo />
          </Link>
          <MobileMenu />
        </Container>

        <Container className="hidden h-24 grid-cols-[1fr_auto_1fr] items-center xl:grid">
          <nav aria-label="Primary">
            <NavList links={primaryNav.left} />
          </nav>
          <Link href="/" aria-label={`${siteConfig.name} home`}>
            <Logo layout="stacked" className="gap-1.5 [&_svg]:h-8 [&>span]:scale-90 [&>span>span:first-child]:text-2xl [&>span>span:last-child]:mt-1 [&>span>span:last-child]:text-[0.65rem]" />
          </Link>
          <div className="flex items-center justify-end gap-10">
            <nav aria-label="Secondary">
              <NavList links={primaryNav.right} />
            </nav>
            <ButtonLink href={bookingHref} variant="dark">
              Book now
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
