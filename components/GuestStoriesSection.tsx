"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "./ui/SectionHeading";

type GuestStory = {
  quote: string;
  name: string;
  context: string;
};

type GuestStoriesSectionProps = {
  testimonials: readonly GuestStory[];
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  motion?: boolean;
};

export function GuestStoriesSection({
  testimonials,
  eyebrow = "Guest Stories",
  title = "What Our Guests",
  titleAccent = "Say",
  motion = false,
}: GuestStoriesSectionProps) {
  const [index, setIndex] = useState(0);
  const story = testimonials[index];

  if (!story) return null;

  return (
    <section className="relative overflow-hidden bg-olive-dark py-20 sm:py-28">
      <CornerFlourish corner="bottom-left" />
      <CornerFlourish corner="top-right" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          motion={motion}
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          light
        />

        <figure
          {...(motion ? { "data-scroll-item": true } : {})}
          className="card-soft mt-12 rounded-3xl p-8 text-center sm:p-10"
        >
          <blockquote className="font-serif text-lg italic leading-relaxed text-ink sm:text-xl">
            &ldquo;{story.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6">
            <p className="text-sm font-semibold text-gold-dark">{story.name}</p>
            <p className="mt-1 text-xs text-ink-muted">{story.context}</p>
          </figcaption>
        </figure>

        {testimonials.length > 1 ? (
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
        ) : null}
      </div>
    </section>
  );
}

function CornerFlourish({ corner }: { corner: "bottom-left" | "top-right" }) {
  const bottomLeft = corner === "bottom-left";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 h-56 w-56 opacity-[0.28] sm:h-80 sm:w-80 ${
        bottomLeft ? "bottom-0 left-0" : "top-0 right-0 rotate-180"
      }`}
    >
      <Image
        src="/images/corner-flourish-gold.png"
        alt=""
        fill
        sizes="320px"
        className="object-contain object-left-bottom"
      />
    </div>
  );
}