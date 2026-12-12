import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-clay-700 text-ivory hover:bg-clay-800",
  dark: "bg-espresso-900 text-ivory hover:bg-espresso-700",
  outline:
    "border border-clay-700 text-clay-800 hover:bg-clay-700 hover:text-ivory",
  light: "bg-ivory text-espresso-900 hover:bg-champagne",
};

type Variant = keyof typeof variants;

function buttonClasses(variant: Variant, className?: string) {
  return cn(
    "group relative isolate overflow-hidden inline-flex min-h-12 items-center justify-center gap-3 px-7 text-xs font-semibold tracking-[0.18em] uppercase transition-[color,background-color,translate] duration-300 hover:-translate-y-0.5 after:absolute after:inset-y-0 after:-left-1/2 after:-z-10 after:w-1/3 after:-skew-x-12 after:bg-white/20 after:opacity-0 after:transition-[left,opacity] after:duration-700 hover:after:left-[120%] hover:after:opacity-100",
    variants[variant],
    className,
  );
}

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-1"
    >
      →
    </span>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

/** Use for navigation. */
export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
      <Arrow />
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

/** Use for actions such as submitting a form. */
export function Button({
  variant = "primary",
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    >
      {children}
      <Arrow />
    </button>
  );
}
