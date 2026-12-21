import Image from "next/image";
import { site } from "@/lib/content";
import { GoldDivider } from "./ui/GoldDivider";

const highlights = [
  "Elegant Rooms",
  "Soulful Dining",
  "Celebration Venues",
  "Steps from the Temple",
] as const;

export function About() {
  return (
    <section
      id="about"
      data-scroll-section
      className="relative overflow-hidden bg-cream pattern-grid pb-0 pt-14 sm:pt-16"
    >
      <Ornament className="pointer-events-none absolute left-0 top-0 h-32 w-32 text-gold/25 sm:h-48 sm:w-48" />

      <div className="relative mx-auto max-w-3xl px-4 pb-10 text-center sm:px-6 sm:pb-12">
        <p
          data-scroll-item
          className="mb-4 text-xs font-medium tracking-[0.35em] text-gold-dark uppercase"
        >
          About Us
        </p>
        <h2
          data-text-reveal
          className="overflow-hidden font-serif text-3xl text-ink sm:text-4xl md:text-[3.25rem]"
        >
          <span data-text-line className="block">
            Welcome to
          </span>
          <span data-text-line className="block text-gold-dark">
            {site.name}
          </span>
        </h2>
        <GoldDivider className="my-8" />

        <p
          data-scroll-item
          className="text-sm leading-relaxed text-ink-muted sm:text-base"
        >
          {site.name} is Puri&apos;s premier luxury boutique hotel, nestled in
          the spiritual soul of Odisha. Located on Chandan Hazuri Road, in front of
          the revered Ramakrishna Ashram and just minutes from the iconic Jagannath
          Temple, our hotel is where divine serenity and contemporary elegance
          coexist seamlessly.
        </p>
        <p
          data-scroll-item
          className="mt-6 text-sm leading-relaxed text-ink-muted sm:text-base"
        >
          Whether you arrive as a devotee seeking blessings, a traveller drawn to the
          golden sands of the Bay of Bengal, or a business guest in need of polished
          facilities, {site.name} promises a stay that lingers in memory long
          after you leave.
        </p>

        <blockquote
          data-scroll-item
          className="ornate-quote mx-auto mt-8 max-w-xl px-6 py-6 font-serif text-lg italic text-ink sm:mt-10 sm:py-8 sm:text-xl"
        >
          &ldquo;At {site.name}, every stay is a story worth telling.&rdquo;
        </blockquote>
      </div>

      <div
        data-scroll-section
        className="relative overflow-hidden border-t border-olive-dark/10 bg-olive-dark"
      >
        <BandCorner corner="bottom-left" />
        <BandCorner corner="top-right" />

        <div className="relative z-10 px-4 py-14 sm:px-6 sm:py-20">
          <p
            data-scroll-item
            className="text-center text-xs font-semibold tracking-[0.32em] text-gold-light uppercase"
          >
            Our Promise
          </p>
          <h3
            data-text-reveal
            className="mt-4 overflow-hidden text-center font-serif text-2xl text-cream sm:text-3xl md:text-4xl"
          >
            <span data-text-line className="block">
              Heritage warmth,
            </span>
            <span data-text-line className="block text-gold-light">
              modern comfort
            </span>
          </h3>

          <div data-scroll-item className="mx-auto mt-6 flex max-w-md items-center justify-center gap-3">
            <span className="h-px flex-1 bg-cream/20" aria-hidden />
            <span className="text-gold-light" aria-hidden>
              ✦
            </span>
            <span className="h-px flex-1 bg-cream/20" aria-hidden />
          </div>

          <p
            data-scroll-item
            className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-cream/88 sm:text-base sm:leading-8"
          >
            {site.name} is where heritage warmth meets today&apos;s comfort —
            elegant rooms, soulful dining, and spaces crafted for pilgrims, families,
            and celebrations. A pleasant, comfortable stay awaits on Chandan Hazuri
            Road, moments from the Jagannath Temple and the sea.
          </p>

          <ul
            data-scroll-item
            className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {highlights.map((label) => (
              <li
                key={label}
                className="rounded-full border border-cream/20 bg-cream/5 px-4 py-2 text-[0.65rem] font-medium tracking-wide text-cream/90 uppercase backdrop-blur-sm sm:text-xs"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function BandCorner({ corner }: { corner: "bottom-left" | "top-right" }) {
  const bottomLeft = corner === "bottom-left";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 h-44 w-44 opacity-[0.22] sm:h-60 sm:w-60 lg:h-72 lg:w-72 ${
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

function Ornament({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden>
      <path
        d="M5 5c20 10 30 25 35 45M5 15c15 8 25 20 30 35M15 5c8 15 12 30 15 50"
        stroke="currentColor"
        strokeWidth="0.5"
      />
      <circle cx="42" cy="42" r="3" fill="currentColor" opacity="0.5" />
    </svg>
  );
}