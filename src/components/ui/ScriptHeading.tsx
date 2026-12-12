import { cn } from "@/lib/cn";

type ScriptHeadingProps = {
  lead: string;
  /** Shown in a solid colour block, as in the hero. */
  accent: string;
  className?: string;
};

export function ScriptHeading({ lead, accent, className }: ScriptHeadingProps) {
  return (
    <h2
      className={cn(
        "font-script text-4xl leading-snug text-espresso-900 sm:text-5xl",
        className,
      )}
    >
      {lead}{" "}
      <span className="inline-block bg-clay-700 px-4 pb-1 text-ivory">
        {accent}
      </span>
    </h2>
  );
}
