"use client";

import { Anchor, Fish, Lamp, MapPin, Waves, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";
import { SectionHeading } from "./ui/SectionHeading";

const iconByTitle: Record<string, LucideIcon> = {
  "Paradeep Sea Beach": Waves,
  "Paradeep Lighthouse": Lamp,
  "Marine Aquarium, Paradeep": Fish,
  "Paradeep Rock Beach": Waves,
  "Dhamra Port": Anchor,
  "Maa Dhamarai Temple": MapPin,
  "Baba Akhandalamani Temple, Aradi": MapPin,
  Chandbali: Waves,
  "Bhitarkanika National Park": Fish,
  "Gahirmatha Marine Sanctuary": Fish,
  "Raktatirtha Eram": MapPin,
};

export function Heritage() {
  const { slug, heritage, discoverPage } = usePropertyContent();
  const discoverHref = discoverPage ? `/${slug}/discover` : undefined;
  const discoverCtaLabel = discoverPage
    ? discoverPage.banner.eyebrow.replace(/^Discover\s+/i, "Explore ")
    : "Explore the Region";

  return (
    <section id="heritage" data-scroll-section className="bg-cream pattern-grid py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          motion
          eyebrow={heritage.eyebrow}
          title={heritage.title}
          titleAccent={heritage.titleAccent}
        />
        <p
          data-scroll-item
          className="mt-8 text-center text-sm leading-relaxed text-ink-muted sm:text-base"
        >
          {heritage.intro}
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-4">
        {heritage.items.map((item) => {
          const Icon = iconByTitle[item.title] ?? MapPin;

          return (
            <article key={item.title} data-scroll-item className="heritage-card group">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="heritage-card-icon shrink-0 transition-colors duration-300 group-hover:border-gold/45 group-hover:bg-cream">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </div>
                {item.distance ? (
                  <span className="rounded-full border border-ink/10 bg-cream px-2.5 py-1 text-[0.65rem] font-medium tracking-wide text-ink-muted">
                    {item.distance}
                  </span>
                ) : null}
              </div>

              <h3 className="font-serif text-xl text-olive-dark transition-colors duration-300 group-hover:text-gold-dark sm:text-[1.35rem]">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.65rem] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                {item.tag}
              </p>

              <span
                className="mt-4 block h-px w-10 bg-gold/50 transition-all duration-300 group-hover:w-14"
                aria-hidden
              />

              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                {item.text}
              </p>
            </article>
          );
        })}
      </div>

      {discoverHref ? (
        <div className="mx-auto mt-12 max-w-3xl px-4 text-center sm:px-6">
          <Link href={discoverHref} className="btn-primary inline-flex text-sm">
            {discoverCtaLabel}
            <span aria-hidden>→</span>
          </Link>
        </div>
      ) : null}
    </section>
  );
}