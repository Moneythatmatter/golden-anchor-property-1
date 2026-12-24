"use client";

import { useState } from "react";
import { groupTestimonials as testimonials } from "@/lib/group-content";
import { SectionHeading } from "../ui/SectionHeading";

export function GroupTestimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      data-scroll-section
      className="bg-cream pattern-grid py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div data-scroll-item>
          <SectionHeading
            motion
            eyebrow="Guest Testimonials"
          title="What Our Guests"
          titleAccent="Are Saying"
            subtitle="Voices from Paradeep, Dhamara, and travellers who have made Golden Anchor part of their journey."
          />
        </div>

        <figure
          data-scroll-item
          className="relative mt-12 overflow-hidden rounded-3xl border border-olive-dark/12 bg-surface p-8 text-center shadow-[0_16px_56px_rgb(77_6_28/0.1)] sm:p-10"
        >
          <div
            className="pointer-events-none absolute inset-x-8 top-0 h-1 rounded-full bg-gradient-to-r from-transparent via-gold/50 to-transparent"
            aria-hidden
          />
          <blockquote className="font-serif text-lg leading-relaxed text-ink italic sm:text-xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <p className="text-sm font-semibold text-olive-dark">{t.name}</p>
            <p className="mt-1 text-xs text-ink-muted">{t.context}</p>
          </figcaption>
        </figure>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-2 rounded-full transition ${
                i === index ? "w-8 bg-olive-dark" : "w-2 bg-olive-dark/20"
              }`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

        <div
          data-scroll-item
          className="mt-14 flex flex-wrap items-center justify-center gap-10 rounded-2xl border border-ink/8 bg-surface/80 px-6 py-8 text-center sm:gap-14"
        >
          <div>
            <p className="font-stat text-3xl text-olive-dark">4.0+</p>
            <p className="text-xs tracking-wide text-ink-muted uppercase">Paradeep ratings</p>
          </div>
          <div className="hidden h-10 w-px bg-ink/10 sm:block" aria-hidden />
          <div>
            <p className="font-stat text-3xl text-olive-dark">2</p>
            <p className="text-xs tracking-wide text-ink-muted uppercase">
              Coastal properties
            </p>
          </div>
          <div className="hidden h-10 w-px bg-ink/10 sm:block" aria-hidden />
          <div>
            <p className="text-sm font-medium text-olive-dark">Since 1990</p>
            <p className="text-xs text-ink-muted">Maritime hospitality</p>
          </div>
        </div>
      </div>
    </section>
  );
}