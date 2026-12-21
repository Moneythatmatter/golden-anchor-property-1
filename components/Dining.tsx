import Image from "next/image";
import Link from "next/link";

export function Dining() {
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
            src="/images/dining-bg.jpg"
            alt="Elegant heritage-inspired interior"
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
              Sunshine Restaurant
            </p>
            <h2
              data-text-reveal
              className="mt-4 overflow-hidden text-center font-serif text-3xl leading-snug text-ink sm:text-4xl lg:text-left"
            >
              <span data-text-line className="block">Rooftop Dining with a</span>
              <span data-text-line className="block">View and a Soul</span>
            </h2>
            <p className="mt-5 text-center text-sm leading-relaxed text-ink-muted lg:text-left">
              Perched on the 5th floor, Sunshine Multi-Cuisine Restaurant serves
              leisurely breakfasts, flavourful lunches and candlelit dinners daily
              from 7:30 AM to 11:00 PM.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-medium text-ink-muted lg:justify-start">
              <span>7:30 AM – 11:00 PM</span>
              <span className="text-gold-dark">5th Floor Rooftop</span>
            </div>
            <div className="mt-8 flex justify-center lg:justify-start">
              <Link href="/contact" className="btn-primary text-sm">
                Explore Dining
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}