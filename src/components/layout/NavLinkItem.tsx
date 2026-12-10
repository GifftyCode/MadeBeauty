"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type NavLinkItemProps = ComponentProps<typeof Link> & { href: string };

/** A link that marks itself as the current page. */
export function NavLinkItem({ href, ...props }: NavLinkItemProps) {
  const pathname = usePathname();
  const active =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link href={href} aria-current={active ? "page" : undefined} {...props} />
  );
}
