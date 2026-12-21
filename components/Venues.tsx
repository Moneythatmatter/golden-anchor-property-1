import Image from "next/image";
import Link from "next/link";
import { GoldDivider } from "./ui/GoldDivider";

export function Venues() {
  return (
    <section
      id="venues"
      data-scroll-section
      className="relative overflow-hidden bg-cream pattern-grid py-20 sm:py-28"
    >
      <Ornament className="pointer-events-none absolute left-0 top-0 h-36 w-36 text-gold/20" />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p data-scroll-item className="mb-4 text-xs tracking-[0.35em] text-gold-dark uppercase">
          Grand Celebration Hall
        </p>
        <h2
          data-text-reveal
          className="overflow-hidden font-serif text-3xl text-ink sm:text-4xl md:text-5xl"
        >
          <span data-text-line className="block">
            Every Celebration Deserves a
          </span>
          <span data-text-line className="block text-gold-dark">
            Grand Stage
          </span>
        </h2>
        <GoldDivider className="my-8" />
        <p
          data-scroll-item
          className="text-sm leading-relaxed text-ink-muted sm:text-base"
        >
          Our 1,800 sq. ft. Grand Celebration Hall on the 1st floor accommodates up to
          150 guests and is fully equipped for weddings, ring ceremonies, birthday
          celebrations, corporate conferences and private parties. Multiple seating
          layouts available.
        </p>
        <Link
          data-scroll-item
          href="/contact"
          className="btn-primary mt-10 inline-flex"
        >
          Plan Your Event
          <span aria-hidden>→</span>
        </Link>
      </div>

      <div data-scroll-item className="relative mx-auto mt-14 max-w-5xl px-4 sm:px-6">
        <div className="relative aspect-[16/10] overflow-hidden border border-gold/30 shadow-lg">
          <Image
            src="/images/venue-hall.jpg"
            alt="Grand Celebration Hall with golden décor and banquet seating"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-gold px-4 py-2 text-xs tracking-wide text-cream uppercase">
            <PeopleIcon />
            Up to 150 Guests
          </div>
        </div>
      </div>
    </section>
  );
}

function Ornament({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden>
      <path d="M5 5c20 10 30 25 35 45" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeWidth={1.5} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 11-8 0 4 4 0 018 0zm6 4a4 4 0 00-4-4H9a4 4 0 00-4 4" />
    </svg>
  );
}