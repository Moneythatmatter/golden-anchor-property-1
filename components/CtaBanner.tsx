import Link from "next/link";
import { site } from "@/lib/content";

export function CtaBanner() {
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
          <span data-text-line className="block">Your Perfect Puri Stay</span>
          <span data-text-line className="block">Starts Here</span>
        </h2>
        <p data-scroll-item className="mt-6 text-sm text-ink-muted">
          Grand Deluxe from Rs. 5,000 per night · Grand Premium from Rs. 6,000 per
          night
        </p>
        <p data-scroll-item className="mt-2 text-sm text-ink-muted/90">
          Complimentary breakfast included with every room.
        </p>
        <div
          data-scroll-item
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/contact" className="btn-primary">
            Book Directly and Save
          </Link>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="btn-outline-olive"
          >
            Call Us to Reserve
          </a>
        </div>
      </div>
    </section>
  );
}