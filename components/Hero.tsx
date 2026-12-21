"use client";

import Image from "next/image";
import Link from "next/link";
import { forwardRef } from "react";

const HERO_IMAGE = {
  src: "/images/hero-pool.jpg",
  alt: "Twilight pool and heritage colonnade at Golden Anchor",
} as const;

const stats = [
  { value: "36+", label: "Elegant Rooms" },
  { value: "98%", label: "Happy Guests" },
  { value: "9.4", label: "Guest Rating" },
] as const;

type HeroProps = {
  motionReady?: boolean;
};

export const Hero = forwardRef<HTMLElement, HeroProps>(function Hero(
  { motionReady = true },
  ref,
) {
  return (
    <section
      ref={ref}
      data-parallax-root
      className="relative isolate h-[100dvh] max-h-[100dvh] overflow-hidden bg-olive-dark"
    >
      <div
        data-hero-media
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>
      <div
        data-hero-overlay
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-olive-dark/72 via-olive-dark/35 to-olive-dark/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-dark/45 via-transparent to-olive-dark/20"
        aria-hidden
      />

      <div
        className={`relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 py-20 transition-opacity duration-300 sm:px-6 sm:py-24 lg:px-8 ${
          motionReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-2xl text-center [perspective:800px]">
          <p data-hero-badge className="pill-badge">
            Heritage Crafted for You
          </p>
          <h1 className="mt-6 overflow-hidden font-serif text-4xl leading-[1.12] text-cream sm:text-5xl lg:text-6xl">
            <span data-hero-line className="block">
              Stays That Transform
            </span>
            <span data-hero-line className="block text-gold-light">
              Your Journey
            </span>
          </h1>
          <p
            data-hero-sub
            className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-cream/85 sm:mt-6 sm:text-lg"
          >
            Have a pleasant and comfortable stay — premium boutique hospitality
            in Puri, steps from Jagannath Temple and the Bay of Bengal.
          </p>
          <div data-hero-stats className="hero-stats-bar mx-auto mt-7 sm:mt-8">
            {stats.map((s) => (
              <div key={s.label} className="hero-stat-cell">
                <p className="font-stat text-2xl leading-none text-gold-light sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-[0.55rem] font-semibold tracking-[0.16em] text-cream/75 uppercase sm:mt-2 sm:text-[0.6rem]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <div className="relative z-20 mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <Link
              data-hero-cta
              href="#rooms"
              className="btn-gold w-full sm:w-auto"
            >
              Explore Rooms
              <span aria-hidden>→</span>
            </Link>
            <Link
              data-hero-cta
              href="/contact"
              className="btn-outline-cream w-full border-cream bg-cream/10 backdrop-blur-sm sm:w-auto"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});