"use client";

import { useEffect, useRef } from "react";

type CountUpProps = { value: number; suffix?: string };

const format = (n: number) => n.toLocaleString("en-NG");

/**
 * Counts up the first time it scrolls into view. The server renders the final
 * figure, so it stays correct without JavaScript or with motion turned off.
 */
export function CountUp({ value, suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1600, 1);
          const eased = 1 - (1 - t) ** 3;
          node.textContent = format(Math.round(value * eased)) + suffix;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix]);

  return <span ref={ref}>{format(value) + suffix}</span>;
}
