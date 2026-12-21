import { Building2, Landmark, UtensilsCrossed, Waves } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { heritage } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";

const iconByTitle: Record<(typeof heritage)[number]["title"], LucideIcon> = {
  "Jagannath Temple": Landmark,
  Mahaprasad: UtensilsCrossed,
  "Puri Beach": Waves,
  "Konark Sun Temple": Building2,
};

export function Heritage() {
  return (
    <section id="heritage" data-scroll-section className="bg-cream pattern-grid py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Discover Puri"
          title="Sacred Journeys &"
          titleAccent="Cultural Treasures"
        />
        <p
          data-scroll-item
          className="mt-8 text-center text-sm leading-relaxed text-ink-muted sm:text-base"
        >
          Puri is more than a destination—it&apos;s a spiritual experience. Let us guide
          you through ancient temples, traditional crafts, and natural wonders.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-4">
        {heritage.map((item) => {
          const Icon = iconByTitle[item.title];

          return (
            <article key={item.title} data-scroll-item className="heritage-card group">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="heritage-card-icon shrink-0 transition-colors duration-300 group-hover:border-gold/45 group-hover:bg-cream">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </div>
                <span className="rounded-full border border-ink/10 bg-cream px-2.5 py-1 text-[0.65rem] font-medium tracking-wide text-ink-muted">
                  {item.distance}
                </span>
              </div>

              <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                {item.tag}
              </p>
              <h3 className="mt-2 font-serif text-xl text-olive-dark transition-colors duration-300 group-hover:text-gold-dark sm:text-[1.35rem]">
                {item.title}
              </h3>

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
    </section>
  );
}