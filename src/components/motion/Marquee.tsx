import { LogoMark } from "@/components/brand/LogoMark";

/** Endless ribbon of words. Pauses on hover. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  return (
    <div className="marquee overflow-hidden bg-clay-700 py-5 text-ivory">
      <div className="marquee-track flex w-max">
        {[false, true].map((duplicate) => (
          <ul
            key={String(duplicate)}
            aria-label={duplicate ? undefined : label}
            aria-hidden={duplicate || undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-10 pr-10 font-display text-2xl whitespace-nowrap italic"
              >
                {item}
                <LogoMark className="h-5 w-auto text-champagne" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
