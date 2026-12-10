export type NavLink = { label: string; href: string };

/** Split around the centred logo on desktop. */
export const primaryNav = {
  left: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
  ],
  right: [
    { label: "Shop", href: "/shop" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
} satisfies Record<string, NavLink[]>;

export const allNavLinks: NavLink[] = [...primaryNav.left, ...primaryNav.right];

export const treatmentLinks: NavLink[] = [
  { label: "Spa & Relaxation", href: "/services#spa-relaxation" },
  { label: "Skin & Facials", href: "/services#skin-facials" },
  { label: "Body Contouring", href: "/services#body-contouring" },
  { label: "Scar & Skin Correction", href: "/services#skin-correction" },
  { label: "Teeth Whitening", href: "/services#dental-aesthetics" },
  { label: "IV Drips & Wellness", href: "/services#wellness" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

export const bookingHref = "/book";
