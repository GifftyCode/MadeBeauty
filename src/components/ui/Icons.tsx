import type { ComponentProps, ReactNode } from "react";

type IconProps = ComponentProps<"svg">;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      width="16"
      height="16"
      {...props}
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </Icon>
);

export const MailIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </Icon>
);

export const ClockIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Icon>
);

export const PinIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
    <circle cx="12" cy="9.500" r="2.500" />
  </Icon>
);

export const InstagramIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </Icon>
);

export const WhatsAppIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M3 21l1.600-4.700A9 9 0 1 1 8 19.500L3 21Z" />
    <path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2.200-1-1 1a5 5 0 0 1-2.800-2.800l1-1-1-2.200L9 8.500Z" />
  </Icon>
);

export const MenuIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 7h16M4 12h16M10 17h10" />
  </Icon>
);

export const CloseIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
);

export const ConsultIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.500 15.500 5 5M8 11c1.500 1.800 3.500 1.800 5 0" />
  </Icon>
);

export const HandsIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 21C6 17.500 3.500 14 3.500 10a4 4 0 0 1 8.500-1.500A4 4 0 0 1 20.500 10c0 4-2.500 7.500-8.500 11Z" />
  </Icon>
);

export const HygieneIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 3 4.500 6v5c0 5 3.200 8.400 7.500 10 4.300-1.600 7.500-5 7.500-10V6L12 3Z" />
    <path d="m8.500 12 2.500 2.500 4.500-5" />
  </Icon>
);

export const HonestIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 5h16v11H10l-5 4v-4H4V5Z" />
    <path d="M8.500 9h7M8.500 12h4" />
  </Icon>
);
