type LogoMarkProps = {
  className?: string;
};

/** The MadeBeauty flame, redrawn as a vector. Inherits the current text colour. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 80"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M32 2C38 17 54 29 54 46c0 12-8 21-17 23 7-4 11-10 11-18 0-11-10-17-15-29-5 12-17 19-17 31 0 7 4 13 11 16-11-2-19-11-19-23C8 29 26 17 32 2Z" />
      <path d="M13 71c4-2 9-3 13-3-3 1-5 2-5 3 0 2 5 3 11 3s11-1 11-3c0-1-2-2-5-3 4 0 9 1 13 3-1 4-9 7-19 7s-18-3-19-7Z" />
    </svg>
  );
}
