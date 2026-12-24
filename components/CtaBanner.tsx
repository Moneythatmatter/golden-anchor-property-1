"use client";

import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";

export function CtaBanner() {
  const { slug, site, ctaBanner } = usePropertyContent();

  return (
    <section
      id="book"
      data-scroll-section
      className="bg-cream pattern-grid border-y border-ink/10 py-20 text-center sm:py-24"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h2
          data-text-reveal
          className="overflow-hidden font-serif text-3xl text-ink sm:text-4xl"
        >
          <span data-text-line className="block">
            {ctaBanner.title}
          </span>
          {ctaBanner.titleAccent ? (
            <span data-text-line className="block">
              {ctaBanner.titleAccent}
            </span>
          ) : null}
        </h2>
        <p data-scroll-item className="mt-6 text-sm text-ink-muted">
          {ctaBanner.line1}
        </p>
        {ctaBanner.line2 ? (
          <p data-scroll-item className="mt-2 text-sm text-ink-muted/90">
            {ctaBanner.line2}
          </p>
        ) : null}
        <div
          data-scroll-item
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href={`/${slug}/contact`} className="btn-primary text-center text-xs sm:text-sm">
            {ctaBanner.primaryCta}
          </Link>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="btn-outline-olive text-center text-xs sm:text-sm"
          >
            {ctaBanner.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}