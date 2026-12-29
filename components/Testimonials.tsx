"use client";

import Image from "next/image";
import { useState } from "react";
import { usePropertyContent } from "@/contexts/PropertyContext";
import { SectionHeading } from "./ui/SectionHeading";

export function Testimonials() {
  const { testimonials } = usePropertyContent();
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section
      data-scroll-section
      className="relative overflow-hidden bg-[#500b22] py-20 sm:py-28"
    >
      <CornerFlourish corner="bottom-left" />
      <CornerFlourish corner="top-right" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          motion
          eyebrow="Guest Experiences"
          title="What Our Guests"
          titleAccent="Are Saying"
          light
        />

        <figure data-scroll-item className="card-soft mt-12 rounded-3xl p-8 text-center sm:p-10">
          <blockquote className="font-serif text-lg leading-relaxed text-ink italic sm:text-xl md:text-2xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <p className="text-sm font-semibold text-gold-dark">{t.name}</p>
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
                i === index ? "w-8 bg-gold" : "w-2 bg-cream/50"
              }`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-8 border-t border-cream/15 pt-12 text-center">
          <Badge label="TripAdvisor" sub="Traveller's Choice 2025" light />
          <Badge label="Condé Nast" sub="Best Heritage Hotel" light />
          <div>
            <p className="font-stat text-3xl text-gold-light">9.4 / 10</p>
            <p className="text-xs tracking-wide text-cream/60 uppercase">Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CornerFlourish({ corner }: { corner: "bottom-left" | "top-right" }) {
  const bottomLeft = corner === "bottom-left";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 h-56 w-56 opacity-[0.28] sm:h-80 sm:w-80 sm:opacity-[0.24] lg:h-[22rem] lg:w-[22rem] lg:opacity-[0.22] ${
        bottomLeft
          ? "bottom-0 left-0"
          : "top-0 right-0 rotate-180 origin-center"
      }`}
    >
      <Image
        src="/images/corner-flourish-gold.png"
        alt=""
        fill
        sizes="(max-width: 640px) 224px, 352px"
        className={`object-contain ${bottomLeft ? "object-left-bottom" : "object-left-bottom"}`}
      />
    </div>
  );
}

function Badge({ label, sub, light }: { label: string; sub: string; light?: boolean }) {
  return (
    <div>
      <p className={`text-sm font-medium ${light ? "text-cream" : "text-ink"}`}>{label}</p>
      <p className={`text-xs ${light ? "text-cream/55" : "text-ink-muted"}`}>{sub}</p>
    </div>
  );
}