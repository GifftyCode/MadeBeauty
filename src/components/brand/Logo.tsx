import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

type LogoProps = {
  /** "light" for dark backgrounds, "dark" for light backgrounds. */
  tone?: "light" | "dark";
  layout?: "horizontal" | "stacked";
  className?: string;
};

export function Logo({
  tone = "dark",
  layout = "horizontal",
  className,
}: LogoProps) {
  const stacked = layout === "stacked";
  const light = tone === "light";

  return (
    <span
      role="img"
      aria-label={siteConfig.name}
      className={cn(
        "inline-flex items-center",
        stacked ? "flex-col gap-3" : "gap-3",
        className,
      )}
    >
      <LogoMark
        className={cn(
          stacked ? "h-20" : "h-11",
          "w-auto",
          light ? "text-champagne" : "text-clay-700",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "flex flex-col leading-none",
          stacked ? "items-center" : "items-start",
        )}
      >
        <span
          className={cn(
            "font-display font-semibold tracking-[0.12em] uppercase",
            stacked ? "text-4xl" : "text-xl",
            light ? "text-ivory" : "text-espresso-900",
          )}
        >
          MadeBeauty
        </span>
        <span
          className={cn(
            "font-medium tracking-[0.55em] uppercase",
            stacked ? "mt-2 pl-[0.55em] text-xl" : "mt-1 text-xs",
            light ? "text-champagne" : "text-clay-700",
          )}
        >
          Spa
        </span>
      </span>
    </span>
  );
}
