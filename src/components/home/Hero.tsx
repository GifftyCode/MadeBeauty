"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { BrushStrokes, Leaves, Waves } from "./HeroDecor";

const slides = [
  {
    lead: "Spa &",
    accent: "Massage",
    text: "Slow, skilled hands and warm oils to ease tired muscles and quiet a busy mind.",
    image: "/images/hero/massage.jpg",
    alt: "Therapist giving a relaxing back massage to a client with her eyes closed",
    focus: "object-[50%_60%] sepia-[.2] saturate-[.85]",
  },
  {
    lead: "Skin &",
    accent: "Facials",
    text: "Cleansing, brightening and acne care, planned after a proper look at your skin.",
    image: "/images/hero/face-mask.jpg",
    alt: "Therapist brushing a green face mask onto a client",
    focus: "object-center",
  },
  {
    lead: "Expert &",
    accent: "Care",
    text: "Trained hands working together, so every visit is unhurried and attentive.",
    image: "/images/hero/team.jpg",
    alt: "Three therapists treating two clients in a bright treatment room",
    focus: "object-center",
  },
];

const cards = [
  {
    title: "Body oils",
    image: "/images/hero/body-oils.jpg",
    href: "/shop",
  },
  {
    title: "Skincare",
    image: "/images/hero/skincare.jpg",
    href: "/shop",
  },
];

/** Organic photo outline, expressed in 0–1 units so it scales with the box. */
const blob =
  "M.02.5C.01.3.04.1.2.05S.46.08.68.03.96.05.98.24.96.52.99.7.97.95.78.96.52.93.3.98.04.93.02.76.03.64.02.5Z";

const pad = (value: number) => String(value).padStart(2, "0");

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const slide = slides[active];
  const halted = paused || hovered || focused;

  const step = (by: number) =>
    setActive((current) => (current + by + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Our treatments"
      onFocus={() => setFocused(true)}
      onBlur={(event) =>
        !event.currentTarget.contains(event.relatedTarget) && setFocused(false)
      }
      className="relative isolate overflow-hidden bg-white"
    >
      <Waves />

      <svg aria-hidden="true" className="absolute size-0">
        <clipPath id="hero-blob" clipPathUnits="objectBoundingBox">
          <path d={blob} />
        </clipPath>
      </svg>

      <div className="mx-auto grid w-full max-w-[110rem] items-center gap-10 px-5 py-10 sm:px-8 lg:min-h-[max(34rem,calc(100svh-13rem))] lg:grid-cols-[auto_2.1fr_1fr] lg:py-6 lg:content-center lg:gap-y-0">
        {/* Slide numbers */}
        <div className="order-4 flex items-center justify-center gap-4 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:flex-col lg:self-center">
          {slides.map((item, index) => (
            <button
              key={item.accent}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${item.lead} ${item.accent}`}
              aria-current={index === active}
              className="flex flex-col items-center gap-2 text-base text-muted/60 transition-all hover:text-ink aria-[current=true]:text-2xl aria-[current=true]:text-ink"
            >
              {pad(index + 1)}
              <span className="block h-0.5 w-8 overflow-hidden bg-line">
                {index === active && (
                  <span
                    onAnimationEnd={() => step(1)}
                    style={{ animationPlayState: halted ? "paused" : "running" }}
                    className="block h-full origin-left bg-clay-700 motion-safe:animate-[progress_6s_linear_forwards]"
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Photograph */}
        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          className="relative order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <div className="relative mx-auto aspect-[3/2] w-full lg:max-w-[max(36rem,calc((100svh-17rem)*1.5))]">
            <div className="float absolute inset-x-0 -inset-y-[5%]">
              <BrushStrokes />
            </div>
            <Leaves className="absolute -top-6 -left-4 h-36 -rotate-12 text-clay-500/60" />
            <Leaves className="absolute right-2 -bottom-10 h-40 rotate-[28deg] text-clay-700/50" />

            <div className="blob-in absolute inset-[1%] [clip-path:url(#hero-blob)]">
              {slides.map((item, index) => (
                <Image
                  key={item.image}
                  src={item.image}
                  alt={item.alt}
                  aria-hidden={index !== active}
                  fill
                  sizes="(min-width: 64rem) 65vw, 100vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className={cn(
                    "object-cover transition-[opacity,scale] duration-1000 ease-out",
                    item.focus,
                    index === active
                      ? "scale-100 opacity-100"
                      : "scale-110 opacity-0",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-2 lg:justify-start">
            {[
              { label: "Previous slide", icon: "←", run: () => step(-1) },
              {
                label: paused ? "Play slideshow" : "Pause slideshow",
                icon: paused ? "▶" : "❚❚",
                run: () => setPaused((value) => !value),
              },
              { label: "Next slide", icon: "→", run: () => step(1) },
            ].map((control) => (
              <button
                key={control.icon === "←" || control.icon === "→" ? control.icon : "play"}
                type="button"
                onClick={control.run}
                aria-label={control.label}
                className="grid size-9 place-items-center rounded-md bg-clay-700 text-xs text-ivory transition-colors hover:bg-espresso-900"
              >
                <span aria-hidden="true">{control.icon}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Words */}
        <div className="order-1 text-center lg:col-start-3 lg:row-start-1 lg:self-end lg:text-right">
          <div key={slide.accent} className="slide-in">
            <h1 className="font-script text-[clamp(2.75rem,3.6vw,4rem)] leading-tight text-espresso-900">
              {slide.lead}{" "}
              <span className="inline-block bg-clay-700 px-4 pb-1 text-ivory">
                {slide.accent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-sm leading-8 text-muted lg:mr-0">
              {slide.text}
            </p>
          </div>
        </div>

        {/* Search and shop links */}
        <div className="order-3 text-center lg:col-start-3 lg:row-start-2 lg:self-start lg:text-right">
          <form
            action="/services"
            role="search"
            className="inline-flex w-full lg:mt-8 max-w-xs items-center rounded-full bg-clay-700 p-1.5 shadow-soft"
          >
            <label htmlFor="hero-search" className="sr-only">
              Search treatments
            </label>
            <input
              id="hero-search"
              type="search"
              name="q"
              placeholder="Search treatments..."
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ivory placeholder:text-ivory/85"
            />
            <button
              type="submit"
              aria-label="Search"
              className="grid size-9 place-items-center rounded-full bg-ivory text-clay-800 transition-transform hover:translate-x-0.5"
            >
              <span aria-hidden="true">›</span>
            </button>
          </form>

          <ul className="mt-8 flex flex-wrap justify-center gap-6 lg:mt-10 lg:justify-end">
            {cards.map((card, index) => (
              <li
                key={card.title}
                className="fade-up"
                style={{ animationDelay: `${400 + index * 150}ms` }}
              >
                <Link href={card.href} className="group flex items-center gap-3">
                  <span className="relative block size-20 overflow-hidden rounded-xl border-4 border-white shadow-soft">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="5rem"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </span>
                  <span className="text-left text-sm">
                    <span className="block font-medium text-ink">
                      {card.title}
                    </span>
                    <span className="text-clay-700">Shop now →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
