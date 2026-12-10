"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";

const slides = [
  {
    tab: "Relax",
    image: "/images/hero/spa-robe.jpg",
    alt: "Smiling woman in a white spa robe and towel holding a cup of coffee",
    title: "Signature Spa Rituals",
    detail: "Unhurried care, head to toe",
    href: "/services#spa-relaxation",
  },
  {
    tab: "Glow",
    image: "/images/hero/skin-glow.jpg",
    alt: "Woman with radiant skin wearing a champagne head wrap",
    title: "Advanced Skin Therapy",
    detail: "Facials, acne and brightening care",
    href: "/services#skin-facials",
  },
  {
    tab: "Restore",
    image: "/images/hero/hot-stone.jpg",
    alt: "Therapist placing warm black stones along a guest's back",
    title: "Hot Stone Therapy",
    detail: "Deep warmth for tired muscles",
    href: "/services#spa-relaxation",
  },
];

/** Arched photo slideshow. The progress bar's animation drives autoplay. */
export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const slide = slides[active];
  const halted = paused || engaged;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Our experiences"
      onPointerEnter={(e) => e.pointerType === "mouse" && setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      className="relative mx-auto w-full max-w-[26rem] lg:max-w-[29rem]"
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-4 -translate-y-4 rounded-t-full border border-champagne/40"
        />
        <div className="hero-arch relative aspect-[10/13] overflow-hidden rounded-t-full bg-espresso-700">
          {slides.map((item, index) => (
            <Image
              key={item.image}
              src={item.image}
              alt={item.alt}
              aria-hidden={index !== active}
              fill
              sizes="(min-width: 64rem) 29rem, 26rem"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              className={cn(
                "object-cover transition-[opacity,scale] duration-[1400ms] ease-out",
                index === active ? "scale-100 opacity-100" : "scale-110 opacity-0",
              )}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-espresso-950/60 to-transparent" />
        </div>

        {/* Rotating booking seal */}
        <Link
          href="/book"
          aria-label="Book your visit"
          className="group absolute top-16 -left-3 grid size-28 place-items-center rounded-full bg-champagne text-espresso-900 shadow-soft sm:-left-12 sm:size-32"
        >
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="absolute inset-0 motion-safe:animate-[spin_18s_linear_infinite]"
          >
            <path
              id="seal-ring"
              fill="none"
              d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"
            />
            <text className="fill-current text-[10.5px] font-semibold uppercase">
              <textPath href="#seal-ring" textLength="280">
                Book your visit • MadeBeauty •
              </textPath>
            </text>
          </svg>
          <span
            aria-hidden="true"
            className="text-2xl transition-transform duration-300 group-hover:rotate-45"
          >
            ↗
          </span>
        </Link>

        {/* Floating treatment card */}
        <div className="float absolute right-3 bottom-5 left-3 sm:-right-8 sm:left-auto sm:w-72">
          <Link
            key={slide.title}
            href={slide.href}
            className="card-in flex items-center justify-between gap-4 border border-ivory/25 bg-espresso-950/55 p-5 text-ivory backdrop-blur-md transition-colors hover:bg-espresso-950/75"
          >
            <span>
              <span className="block font-display text-2xl leading-tight">
                {slide.title}
              </span>
              <span className="mt-1 block text-xs text-blush/80">
                {slide.detail}
              </span>
            </span>
            <span aria-hidden="true" className="text-champagne">
              →
            </span>
          </Link>
        </div>
      </div>

      <div className="mt-6 flex items-end gap-4">
        <div className="grid flex-1 grid-cols-3 gap-3">
          {slides.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => setActive(index)}
              aria-current={index === active}
              className="py-1 text-left text-[0.7rem] font-semibold tracking-[0.2em] text-blush/60 uppercase transition-colors hover:text-ivory aria-[current=true]:text-champagne"
            >
              <span className="mb-3 block h-px overflow-hidden bg-ivory/20">
                {index === active && (
                  <span
                    onAnimationEnd={() =>
                      setActive((current) => (current + 1) % slides.length)
                    }
                    style={{ animationPlayState: halted ? "paused" : "running" }}
                    className="block h-full origin-left bg-champagne motion-safe:animate-[progress_6s_linear_forwards]"
                  />
                )}
              </span>
              0{index + 1} {item.tab}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="grid size-10 place-items-center rounded-full border border-ivory/25 text-[0.65rem] text-ivory hover:border-champagne motion-reduce:hidden"
        >
          <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
        </button>
      </div>
    </div>
  );
}
