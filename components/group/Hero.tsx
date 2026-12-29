"use client";

import Link from "next/link";
import { heroQuickLinks } from "@/lib/group-content";

const HERO_VIDEO = "/videos/group.mp4";

export function Hero() {
  return (
    <section
      id="group-hero"
      data-parallax-root
      className="relative isolate h-[100dvh] max-h-[100dvh] overflow-hidden bg-olive-dark pt-16"
    >
      <div
        data-hero-media
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-hidden
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 mx-auto flex h-[calc(100dvh-4rem)] w-full max-w-5xl flex-col px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h1 className="sr-only">
          Every destination has its own character. Every journey, its own story. A
          hospitality experience shaped by Odisha&apos;s maritime spirit.
        </h1>
        <p data-hero-badge className="pill-badge mx-auto shrink-0">
          Odisha&apos;s Maritime Spirit
        </p>
        <div className="min-h-0 flex-1" aria-hidden />
        <div className="w-full shrink-0 space-y-5 pb-2 sm:space-y-6">
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <Link
              data-hero-cta
              href="#properties"
              className="btn-gold w-full text-xs sm:w-auto sm:text-sm"
            >
              Explore Hotel Golden Anchor
              <span aria-hidden>→</span>
            </Link>
            <Link
              data-hero-cta
              href="/about"
              className="btn-outline-cream w-full border-cream bg-cream/10 text-xs backdrop-blur-sm sm:w-auto sm:text-sm"
            >
              About Us
            </Link>
          </div>
          <nav
            data-hero-stats
            className="hero-quick-nav"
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