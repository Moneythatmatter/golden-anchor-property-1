import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "../ui/SectionHeading";

const milestones = [
  { year: "1984", label: "A vision born at sea" },
  { year: "1990", label: "Golden Anchor, Paradeep" },
  { year: "2015", label: "Welcome extended to Dhamara" },
] as const;

export function Legacy() {
  return (
    <section
      id="legacy"
      data-scroll-section
      className="relative overflow-hidden bg-surface pt-16 pb-0 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-scroll-item>
          <SectionHeading
            motion
            eyebrow="Heritage"
          title="A Legacy That Knows"
          titleAccent="No Abandonment"
            subtitle="Some stories are shaped by the places where they begin. Hotel Golden Anchor's began at sea."
          />
        </div>

        <div className="mx-auto mt-12 max-w-4xl" data-parallax-root>
          <div
            data-scroll-item
            data-parallax="0.12"
            className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-[0_20px_56px_rgb(77_6_28/0.1)] ring-1 ring-ink/8"
          >
            <Image
              src="/images/group-heritage-atrium.jpg"
              alt="Hotel Golden Anchor lobby and heritage hospitality"
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-dark/70 via-olive-dark/20 to-olive-dark/10"
              aria-hidden
            />
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-5" data-scroll-stagger>
            {milestones.map((m) => (
              <li
                key={m.year}
                data-scroll-item
                className="legacy-milestone flex flex-col items-center rounded-2xl border border-ink/8 bg-cream/70 px-4 py-5 text-center"
              >
                <span className="font-stat text-3xl text-olive-dark">{m.year}</span>
                <span className="mt-2 text-xs leading-snug text-ink-muted sm:text-sm">
                  {m.label}
                </span>
              </li>
            ))}
          </ul>

          <div
            data-scroll-item
            className="legacy-prose legacy-prose--center mx-auto mt-10 max-w-2xl"
          >
            <p>
              In 1984, two former Merchant Navy officers, Mr. Paulus and Captain Sodhi,
              envisioned a hotel in Paradeep — a port town that needed a place to welcome
              the people whose lives revolved around the sea. In 1990, Mr. Amarendra Dash
              took that vision forward, setting the foundation for Hotel Golden Anchor.
            </p>
            <p>
              From Paradeep to Dhamara, the journey has continued, but its guiding belief
              remains unchanged: we never turn away from the people who trust us.
            </p>
          </div>

          <blockquote className="ornate-quote mx-auto mt-10 max-w-xl px-6 py-8 text-center font-serif text-xl italic text-ink sm:text-2xl">
            &ldquo;A captain never abandons his ship.&rdquo;
          </blockquote>

          <p className="mt-10 text-center">
            <Link href="/about" className="btn-outline-olive text-xs sm:text-sm">
              Read our full story
              <span aria-hidden>→</span>
            </Link>
          </p>
        </div>
      </div>

      <div className="relative mt-14 overflow-hidden border-t border-olive-dark/10 bg-olive-dark sm:mt-16">
        <BandCorner corner="bottom-left" />
        <BandCorner corner="top-right" />
        <p className="legacy-band-quote relative z-10 px-4 py-14 text-center sm:px-6 sm:py-16">
          Two coastal destinations. One enduring promise of welcome.
        </p>
      </div>
    </section>
  );
}

function BandCorner({ corner }: { corner: "bottom-left" | "top-right" }) {
  const bottomLeft = corner === "bottom-left";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 h-44 w-44 opacity-[0.22] sm:h-60 sm:w-60 ${
        bottomLeft ? "bottom-0 left-0" : "top-0 right-0 rotate-180"
      }`}
    >
      <Image
        src="/images/corner-flourish-gold.png"
        alt=""
        fill
        sizes="288px"
        className="object-contain object-left-bottom"
      />
    </div>
  );
}