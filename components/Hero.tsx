"use client";

import Image from "next/image";
import Link from "next/link";
import { forwardRef } from "react";
import { usePropertyContent } from "@/contexts/PropertyContext";

type HeroProps = {
  motionReady?: boolean;
};

export const Hero = forwardRef<HTMLElement, HeroProps>(function Hero(
  { motionReady = true },
  ref,
) {
  const { slug, hero, roomsPage } = usePropertyContent();
  const exploreRoomsHref = roomsPage ? `/${slug}/rooms` : "#rooms";
  const heroVideo = hero.video;
  const imageSrc = hero.image ?? "/images/hero-pool.jpg";
  const imageAlt = hero.imageAlt ?? "Hotel Golden Anchor";

  return (
    <section
      ref={ref}
      data-parallax-root
      {...(heroVideo ? { "data-hero-video": true } : {})}
      className={`relative isolate overflow-hidden bg-olive-dark ${
        heroVideo
          ? "pt-16 max-sm:h-auto max-sm:max-h-none sm:h-[100dvh] sm:max-h-[100dvh] sm:pt-0"
          : "h-[100dvh] max-h-[100dvh]"
      }`}
    >
      <div
        data-hero-media
        className={`pointer-events-none overflow-hidden will-change-transform ${
          heroVideo
            ? "absolute inset-0 max-sm:static max-sm:h-auto"
            : "absolute inset-0"
        }`}
      >
        {heroVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="hero-video"
            aria-hidden
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        )}
      </div>
      {!heroVideo ? (
        <>
          <div
            data-hero-overlay
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-olive-dark/72 via-olive-dark/35 to-olive-dark/10"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-dark/45 via-transparent to-olive-dark/20"
            aria-hidden
          />
        </>
      ) : null}

      <div
        className={`relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 transition-opacity duration-300 sm:px-6 sm:py-20 lg:px-8 ${
          heroVideo
            ? "hero-video-content py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:h-full sm:justify-stretch sm:py-16"
            : "h-full justify-center py-20 sm:py-24"
        } ${motionReady ? "opacity-100" : "opacity-0"}`}
      >
        {heroVideo ? (
          <div className="mx-auto flex w-full max-w-2xl flex-col text-center sm:h-full sm:min-h-0 sm:justify-stretch">
            <h1 className="sr-only">
              {hero.title} {hero.titleAccent}. {hero.subtitle}
            </h1>
            <p data-hero-badge className="pill-badge mx-auto mb-3 shrink-0 sm:mb-0">
              {hero.badge}
            </p>
            <div className="hidden min-h-0 flex-1 sm:block" aria-hidden />
            <div className="hero-actions relative z-20 mx-auto w-full max-w-md shrink-0 sm:max-w-none">
              <div className="w-full shrink-0 space-y-3 sm:space-y-6">
              <div data-hero-stats className="hero-stats-bar mx-auto">
                {hero.stats.map((s) => (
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
              <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
              <Link
                data-hero-cta
                href={exploreRoomsHref}
                className="btn-gold w-full text-xs sm:w-auto sm:text-sm"
              >
                {hero.primaryCta}
                <span aria-hidden>→</span>
              </Link>
              <Link
                data-hero-cta
                href={`/${slug}/contact`}
                className="btn-outline-cream w-full border-cream bg-cream/10 text-xs backdrop-blur-sm sm:w-auto sm:text-sm"
              >
                {hero.secondaryCta}
              </Link>
              </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-2xl text-center [perspective:800px]">
            <p data-hero-badge className="pill-badge">
              {hero.badge}
            </p>
            <h1 className="mt-6 overflow-hidden font-serif text-4xl leading-[1.12] text-cream sm:text-5xl lg:text-6xl">
              <span data-hero-line className="block">
                {hero.title}
              </span>
              <span data-hero-line className="block text-gold-light">
                {hero.titleAccent}
              </span>
            </h1>
            <p
              data-hero-sub
              className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-cream/85 sm:mt-6 sm:text-lg"
            >
              {hero.subtitle}
            </p>
            <div data-hero-stats className="hero-stats-bar mx-auto mt-7 sm:mt-8">
              {hero.stats.map((s) => (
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
                href={exploreRoomsHref}
                className="btn-gold w-full text-xs sm:w-auto sm:text-sm"
              >
                {hero.primaryCta}
                <span aria-hidden>→</span>
              </Link>
              <Link
                data-hero-cta
                href={`/${slug}/contact`}
                className="btn-outline-cream w-full border-cream bg-cream/10 text-xs backdrop-blur-sm sm:w-auto sm:text-sm"
              >
                {hero.secondaryCta}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});