"use client";

import Image from "next/image";
import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";

export function Dining() {
  const { slug, dining, diningPage } = usePropertyContent();
  const imageSrc = dining.image ?? "/images/dining-bg.jpg";
  const diningHref = diningPage ? `/${slug}/dining` : `/${slug}/contact`;

  return (
    <section
      id="dining"
      data-parallax-root
      data-scroll-section
      className="relative isolate overflow-hidden"
    >
      <div className="relative min-h-[min(85vh,680px)]">
        <div
          data-parallax="0.12"
          className="absolute inset-0 -top-[10%] h-[120%] will-change-transform"
        >
          <Image
            src={imageSrc}
            alt="Restaurant at Golden Anchor"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-olive-dark/80 via-olive-dark/50 to-olive-dark/30"
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex min-h-[min(85vh,680px)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:justify-end lg:px-8">
          <div
            data-scroll-item
            className="glass-light w-full max-w-lg rounded-3xl p-8 sm:p-10 lg:text-left"
          >
            <p className="text-center text-xs font-semibold tracking-[0.25em] text-gold-dark uppercase lg:text-left">
              {dining.eyebrow}
            </p>
            <h2
              data-text-reveal
              className="mt-4 overflow-hidden text-center font-serif text-3xl leading-snug text-ink sm:text-4xl lg:text-left"
            >
              <span data-text-line className="block">
                {dining.title}
              </span>
              <span data-text-line className="block">
                {dining.titleAccent}
              </span>
            </h2>
            <p className="mt-5 text-center text-sm leading-relaxed text-ink-muted lg:text-left">
              {dining.body}
            </p>
            {dining.meta ? (
              <p className="mt-4 text-center text-xs font-medium text-gold-dark lg:text-left">
                {dining.meta}
              </p>
            ) : null}
            <div className="mt-8 flex justify-center lg:justify-start">
              <Link href={diningHref} className="btn-primary text-sm">
                {dining.ctaLabel}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}