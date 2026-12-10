import { cn } from "@/lib/cn";
import { LogoMark } from "@/components/brand/LogoMark";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
}: SectionHeadingProps) {
  const light = tone === "light";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      <p
        className={cn(
          "inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase",
          light ? "text-champagne" : "text-clay-700",
        )}
      >
        <LogoMark className="h-4 w-auto" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-4xl leading-[1.1] font-semibold sm:text-5xl",
          light ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-7",
            light ? "text-blush/80" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
