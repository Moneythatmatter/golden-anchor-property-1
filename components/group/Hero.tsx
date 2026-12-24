"use client";

import Image from "next/image";
import Link from "next/link";
import { heroQuickLinks } from "@/lib/group-content";

const HERO_IMAGE = {
  src: "/images/hero-pool.jpg",
  alt: "Coastal hospitality at Hotel Golden Anchor, Odisha",
} as const;

export function Hero() {
  return (
    <section
      id="group-hero"
      data-parallax-root
      className="relative isolate min-h-[100dvh] overflow-hidden bg-olive-dark pt-16"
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-olive-dark/80 via-olive-dark/45 to-olive-dark/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-dark/55 via-transparent to-olive-dark/25"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] max-w-5xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p data-hero-badge className="pill-badge">
            Odisha&apos;s Maritime Spirit
          </p>
          <h1 className="mt-6 overflow-hidden font-serif text-3xl leading-[1.18] text-cream sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            <span data-hero-line className="block">
              Every destination has its own character.
            </span>
            <span data-hero-line className="mt-2 block text-gold-light">
              Every journey, its own story.
            </span>
          </h1>
          <p
            data-hero-sub
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/88 sm:mt-6 sm:text-lg"
          >
            A hospitality experience shaped by Odisha&apos;s maritime spirit.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <Link data-hero-cta href="#properties" className="btn-gold w-full sm:w-auto">
              Explore Hotel Golden Anchor
              <span aria-hidden>→</span>
            </Link>
            <Link
              data-hero-cta
              href="/about"
              className="btn-outline-cream w-full border-cream bg-cream/10 backdrop-blur-sm sm:w-auto"
            >
              About Us
            </Link>
          </div>

          <nav
            data-hero-stats
            className="hero-quick-nav mt-8 sm:mt-10"
            aria-label="Explore offerings"
          >
            {heroQuickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hero-quick-nav__cell"
                title={item.label}
              >
                <span className="hero-quick-nav__label">
                  <span className="hero-quick-nav__text--short">{item.shortLabel}</span>
                  <span className="hero-quick-nav__text--long">{item.label}</span>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}