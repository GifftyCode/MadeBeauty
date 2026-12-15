import { useId } from "react";

/** Decorative artwork for the hero: waves, brush strokes and leaves. */
export function Waves() {
  return (
    <svg
      viewBox="0 0 1440 700"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
      fill="none"
    >
      <path
        d="M-40 180C220 20 420 330 720 210S1150-30 1480 90"
        className="stroke-blush/70"
        strokeWidth="70"
      />
      <path
        d="M-40 620C260 760 520 470 840 580s420 90 660-60"
        className="stroke-cream"
        strokeWidth="110"
      />
      <path
        d="M-40 230C230 80 430 380 730 260S1160 20 1480 140"
        className="stroke-clay-300/50"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Rough-edged paint dabs that sit behind the photograph. */
export function BrushStrokes() {
  // Each copy on a page needs its own filter id.
  const filterId = `brush-${useId()}`;
  return (
    <svg
      viewBox="0 0 600 480"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="3"
          seed="7"
        />
        <feDisplacementMap in="SourceGraphic" scale="34" />
      </filter>
      <g filter={`url(#${filterId})`} className="fill-clay-500">
        <path d="M118 62c40-44 150-52 184-16 26 30-30 40-86 46-60 8-128 16-98-30Z" />
        <path d="M250 418c50-30 190-44 214-8s-50 62-118 60c-72-2-140-26-96-52Z" />
        <path
          d="M470 118c42 6 90 56 80 92s-40-4-62-34-52-64-18-58Z"
          className="fill-clay-300"
        />
      </g>
    </svg>
  );
}

export function Leaves({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
      className={`pointer-events-none ${className ?? ""}`}
    >
      <path d="M50 158C48 110 52 60 64 8" />
      {[
        [64, 8, 20],
        [58, 42, -48],
        [56, 56, 46],
        [52, 84, -52],
        [50, 100, 50],
        [50, 126, -55],
      ].map(([x, y, angle]) => (
        <path
          key={`${x}-${y}`}
          d="M0 0C-11-9-11-27 0-38 11-27 11-9 0 0Z"
          transform={`translate(${x} ${y}) rotate(${angle})`}
        />
      ))}
    </svg>
  );
}
