import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

const links = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "WhatsApp", href: siteConfig.whatsapp, Icon: WhatsAppIcon },
];

type SocialLinksProps = {
  className?: string;
  itemClassName?: string;
};

export function SocialLinks({ className, itemClassName }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            className={cn(
              "grid size-9 place-items-center rounded-full transition-colors",
              itemClassName,
            )}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
