"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

type CompareSliderProps = {
  treatment: string;
  before?: string;
  after?: string;
};

function Side({
  label,
  src,
  treatment,
  className,
}: {
  label: "Before" | "After";
  src?: string;
  treatment: string;
  className: string;
}) {
  return (
    <div className={cn("absolute inset-0", className)}>
      {src && (
        <Image
          src={src}
          alt={`${treatment}: ${label.toLowerCase()}`}
          fill
          sizes="(min-width: 64rem) 24rem, 100vw"
          className="object-cover"
        />
      )}
      <span
        className={cn(
          "absolute top-4 bg-white/90 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-espresso-900 uppercase",
          label === "Before" ? "left-4" : "right-4",
        )}
      >
        {label}
      </span>
      {!src && (
        <span
          className={cn(
            "absolute bottom-6 w-1/2 px-3 text-center text-sm leading-6 text-espresso-700",
            label === "Before" ? "left-0" : "right-0",
          )}
        >
          Client photo to come
        </span>
      )}
    </div>
  );
}

export function CompareSlider({
  treatment,
  before,
  after,
}: CompareSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] select-none">
      <Side
        label="After"
        src={after}
        treatment={treatment}
        className="bg-gradient-to-br from-blush to-cream"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Side
          label="Before"
          src={before}
          treatment={treatment}
          className="bg-gradient-to-br from-clay-300 to-blush"
        />
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Compare before and after: ${treatment}`}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white peer-focus-visible:[&>span]:outline-2 peer-focus-visible:[&>span]:outline-clay-700"
        style={{ left: `${position}%` }}
      >
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-clay-700 shadow-soft">
          ↔
        </span>
      </div>
    </div>
  );
}
