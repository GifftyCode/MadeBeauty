const petal = "M0 0C-22-24-20-62 0-82 20-62 22-24 0 0Z";

function Bloom({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d={petal} transform={`rotate(${angle})`} pathLength={1} />
      ))}
      <circle r="7" pathLength={1} />
    </g>
  );
}

/** Fine floral line art that draws itself in. Decorative only. */
export function Botanical({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 640"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={`botanical pointer-events-none ${className ?? ""}`}
    >
      <path pathLength={1} d="M40 640C60 520 20 430 110 330S250 230 230 120" />
      <path pathLength={1} d="M75 450C130 440 170 400 175 350 120 360 85 400 75 450Z" />
      <path pathLength={1} d="M105 335C60 320 30 280 30 235 80 245 105 285 105 335Z" />
      <path pathLength={1} d="M215 245C260 250 305 225 320 185 270 180 230 205 215 245Z" />
      <Bloom x={230} y={110} size={1} />
      <Bloom x={95} y={165} size={0.6} />
      <Bloom x={255} y={355} size={0.45} />
    </svg>
  );
}
