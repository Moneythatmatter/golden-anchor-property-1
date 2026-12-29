"use client";

import Link from "next/link";
import { heroQuickLinks } from "@/lib/group-content";

const HERO_VIDEO = "/videos/group.mp4";

export function Hero() {
  return (
    <section
      id="group-hero"
      data-parallax-root
      data-hero-video
      className="relative isolate overflow-hidden bg-olive-dark pt-16 max-sm:h-auto max-sm:max-h-none sm:h-[100dvh] sm:max-h-[100dvh]"
    >
      <div
        data-hero-media
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform max-sm:static max-sm:h-auto"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="hero-video"
          aria-hidden
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </div>

      <div className="hero-video-content relative z-10 mx-auto flex w-full max-w-5xl flex-col px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:h-[calc(100dvh-4rem)] sm:justify-start sm:px-6 sm:py-16 sm:pb-16 lg:px-8">
        <h1 className="sr-only">
          Every destination has its own character. Every journey, its own story. A
          hospitality experience shaped by Odisha&apos;s maritime spirit.
        </h1>
        <p data-hero-badge className="pill-badge mx-auto mb-3 shrink-0 sm:mb-0">
          Odisha&apos;s Maritime Spirit
        </p>
        <div className="hidden min-h-0 flex-1 sm:block" aria-hidden />
        <div className="hero-actions mx-auto w-full max-w-md shrink-0 sm:max-w-none">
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
            className="hero-quick-nav mt-3 sm:mt-6"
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