import { cn } from "@/lib/cn";

type ScriptHeadingProps = {
  lead: string;
  /** Shown in a solid colour block, as in the hero. */
  accent: string;
  as?: "h1" | "h2";
  className?: string;
};

export function ScriptHeading({
  lead,
  accent,
  as: Heading = "h2",
  className,
}: ScriptHeadingProps) {
  return (
    <Heading
      className={cn(
        "font-script text-4xl leading-snug text-espresso-900 sm:text-5xl",
        className,
      )}
    >
      {lead && `${lead} `}
      <span className="inline-block bg-clay-700 px-4 pb-1 text-ivory">
        {accent}
      </span>
    </Heading>
  );
}
