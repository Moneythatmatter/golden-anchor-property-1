"use client";

import { usePropertyContent } from "@/contexts/PropertyContext";

export function FeatureCards() {
  const { features } = usePropertyContent();
  const cols =
    features.length >= 5
      ? "sm:grid-cols-2 lg:grid-cols-5"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section data-scroll-section className="bg-cream pattern-grid py-10 sm:py-14">
      <div className={`mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 ${cols} sm:px-6`}>
        {features.map((item) => (
          <article
            key={item.title}
            data-scroll-item
            className="card-soft p-6 text-center transition hover:shadow-[0_16px_56px_rgb(34_30_26/0.1)] sm:p-8"
          >
            <div className="mx-auto mb-6 text-gold">
              <FeatureIcon type={item.icon} />
            </div>
            <h3 className="font-serif text-xl text-ink">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
              {item.description}
            </p>
            <p className="mt-8">
              <span
                className={`font-stat block text-gold-dark ${
                  item.stat.length > 8
                    ? "text-lg leading-snug sm:text-xl"
                    : "text-4xl sm:text-[2.75rem]"
                }`}
              >
                {item.stat}
              </span>
              <span className="mt-1 block text-[10px] tracking-[0.2em] text-ink-muted/80 uppercase">
                {item.statLabel}
              </span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FeatureIcon({
  type,
}: {
  type: "bed" | "dining" | "venue" | "pool" | "bar";
}) {
  const className = "mx-auto h-12 w-12";
  switch (type) {
    case "bed":
      return (
        <svg className={className} fill="none" viewBox="0 0 48 48" stroke="currentColor">
          <path strokeWidth={1} d="M6 28V38M42 28V38M6 28h36M10 28V18a4 4 0 014-4h20a4 4 0 014 4v10M14 38v4M34 38v4" />
        </svg>
      );
    case "dining":
      return (
        <svg className={className} fill="none" viewBox="0 0 48 48" stroke="currentColor">
          <path strokeWidth={1} d="M16 8v20M16 28v12M12 8v12a4 4 0 004 4M20 8v12a4 4 0 01-4 4M32 8v40M38 8v16a6 6 0 01-6 6" />
        </svg>
      );
    case "bar":
      return (
        <svg className={className} fill="none" viewBox="0 0 48 48" stroke="currentColor">
          <path strokeWidth={1} d="M24 8v32M12 40h24M18 14h12" />
        </svg>
      );
    case "venue":
      return (
        <svg className={className} fill="none" viewBox="0 0 48 48" stroke="currentColor">
          <path strokeWidth={1} d="M8 38h32M12 38V22l12-10 12 10v16M20 38v-8h8v8" />
        </svg>
      );
    case "pool":
      return (
        <svg className={className} fill="none" viewBox="0 0 48 48" stroke="currentColor">
          <path strokeWidth={1} d="M8 20c4-4 8-4 12 0s8 4 12 0 8-4 12 0M8 28c4-4 8-4 12 0s8 4 12 0 8-4 12 0M8 36c4-4 8-4 12 0s8 4 12 0 8-4 12 0" />
        </svg>
      );
  }
}