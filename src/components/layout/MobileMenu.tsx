"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CartLink } from "@/components/cart/CartLink";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/Icons";
import { allNavLinks, bookingHref } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NavLinkItem } from "./NavLinkItem";
import { SocialLinks } from "./SocialLinks";

/** Full-height drawer. A native dialog gives focus trapping and Escape. */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  // Never leave an invisible modal open after resizing to desktop.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onChange = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="grid size-11 place-items-center rounded-full border border-ivory/25 text-ivory"
      >
        <MenuIcon width="20" height="20" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="drawer m-0 ml-auto h-dvh max-h-dvh w-[min(24rem,100%)] bg-espresso-900 text-ivory backdrop:bg-espresso-950/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex min-h-full flex-col px-7 py-6">
          <div className="flex items-center justify-between">
            <Logo tone="light" />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full border border-ivory/25"
            >
              <CloseIcon width="20" height="20" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-8">
            <ul className="divide-y divide-ivory/10">
              {allNavLinks.map((link) => (
                <li key={link.href}>
                  <NavLinkItem
                    href={link.href}
                    onClick={close}
                    className="block py-4 font-display text-3xl aria-[current=page]:text-champagne"
                  >
                    {link.label}
                  </NavLinkItem>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-5 pt-8">
            <ButtonLink
              href={bookingHref}
              onClick={close}
              variant="light"
              className="w-full"
            >
              Book an appointment
            </ButtonLink>
            <Link
              href="/account"
              onClick={close}
              className="block text-center text-sm font-semibold text-champagne"
            >
              My account
            </Link>
            <CartLink
              onClick={close}
              className="block text-center text-sm font-semibold text-champagne"
            />
            <ul className="space-y-2 text-sm text-blush/80">
              {siteConfig.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="flex items-center gap-3">
                    <PhoneIcon />
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
            <SocialLinks itemClassName="border border-ivory/25" />
          </div>
        </div>
      </dialog>
    </>
  );
}
