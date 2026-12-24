import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  aboutHorizonProperties,
  aboutLeadership,
} from "@/lib/group-content";
import { GoldDivider } from "../ui/GoldDivider";

export function AboutPage() {
  return (
  <>
      <section className="relative isolate overflow-hidden bg-olive-dark pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-burgundy.jpg"
            alt=""
            fill
            className="object-cover object-center opacity-40"
            sizes="100vw"
            priority
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/85 via-olive-dark/70 to-olive-dark/90" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="pill-badge">About Us</p>
          <h1 className="mt-6 font-serif text-3xl leading-[1.15] text-cream sm:text-4xl md:text-5xl">
            Born of the Sea.
            <span className="mt-2 block text-gold-light">Rooted in Odisha.</span>
          </h1>
        </div>
      </section>

      <article className="bg-cream pattern-grid">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-center text-base leading-relaxed text-ink-muted sm:text-lg">
            Some hotels are built for a destination. Hotel Golden Anchor was built
            for a way of life. Since 1990, our doors have opened onto Odisha&apos;s
            coastline with a promise inherited from the sea: steady hospitality,
            warm familiarity, and the conviction that you never abandon the people
            in your care.
          </p>
        </div>

        <AboutSection id="heritage" title="Our Heritage">
          <p>
            In 1984, two former Merchant Navy officers—Mr. Paulus and Captain
            Sodhi—looked at the growing port town of Paradeep and saw a simple
            need. Sailors and seafarers returning from long voyages deserved more
            than a place to sleep; they deserved a port of call that felt like
            home.
          </p>
          <p>
            Six years later, in 1990, Mr. Amarendra Dash of the Suryo Group
            recognized that same promise. Acquiring Golden Anchor Private Limited,
            he brought the vision to life, establishing a star-category hotel that
            would anchor Paradeep&apos;s maritime community for decades to come.
          </p>
          <p>
            What began as a refuge for seafarers gradually became woven into the
            rhythm of the coast. When the 1999 Super Cyclone swept across Odisha,
            our team stayed on the rooftop with our guests until the storm passed.
            It was never a policy—just the way we were raised by the sea.{" "}
            <span className="font-medium text-ink">
              A captain never abandons his ship.
            </span>
          </p>
          <p>
            In 2015, we carried that spirit further north to the quiet shores of
            Dhamara, continuing a long-held ambition to offer a Golden Anchor
            welcome at every major port in Odisha.
          </p>
        </AboutSection>

        <AboutSection
          id="spirit"
          title="The Spirit of Our Hospitality"
          variant="band"
        >
          <p>
            We believe true luxury is rarely loud. It lives in the quiet
            reassurance of being remembered, in unhurried service, and in the human
            touch that turns a routine stay into a familiar return. Whether a guest
            arrives off a vessel, steps out of a boardroom, or brings family to
            the coast, our attention stays personal, grounded, and genuine.
          </p>
        </AboutSection>

        <AboutSection id="leadership" title="Leadership">
          <p>
            Today, Hotel Golden Anchor is shaped by two steady hands. The warmth
            and everyday rhythm of our hotels are guided by Managing Director Mrs.
            Annapurna Dash, whose instinct for personal care defines the guest
            experience. Our future is steered by Chairman Mr. Amarendra Dash—a
            self-made, first-generation industrialist whose vision continues to
            bridge Odisha&apos;s heritage with its next chapter of growth.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {aboutLeadership.map((person) => (
              <li key={person.name}>
                <div className="heritage-card h-full text-center sm:text-left">
                  <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                    {person.role}
                  </p>
                  <h3 className="mt-3 font-serif text-xl text-ink">{person.name}</h3>
                </div>
              </li>
            ))}
          </ul>
        </AboutSection>

        <AboutSection id="horizon" title="The Horizon Ahead" variant="surface">
          <p>
            As our story moves beyond port towns into leisure, wellness, and urban
            retreats, our compass remains unchanged. In the coming years, the Golden
            Anchor family will grow across Odisha with Golden Anchor Resort, Chandaka
            in Bhubaneswar (opening its restaurant in 2027), alongside upcoming
            properties in Gopalpur, Cuttack, and our Eco Resort in Ganjam.
          </p>
          <ul className="mt-8 space-y-3">
            {aboutHorizonProperties.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-ink-muted sm:text-base"
              >
                <span className="mt-1.5 text-gold" aria-hidden>
                  ◇
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <blockquote className="ornate-quote mt-10 px-6 py-8 text-center font-serif text-xl italic text-ink sm:text-2xl">
            Different landscapes. New horizons.
            <span className="mt-2 block text-gold-dark">
              The same steady anchor.
            </span>
          </blockquote>
          <p className="mt-12 text-center">
            <Link href="/#properties" className="btn-gold">
              Our current properties
              <span aria-hidden>→</span>
            </Link>
          </p>
        </AboutSection>
      </article>
    </>
  );
}

function AboutSection({
  id,
  title,
  children,
  variant = "default",
}: {
  id: string;
  title: string;
  children: ReactNode;
  variant?: "default" | "band" | "surface";
}) {
  const band = variant === "band";
  const surface = variant === "surface";

  return (
    <section
      id={id}
      className={`border-t border-olive-dark/10 py-14 sm:py-16 ${
        band ? "relative overflow-hidden bg-olive-dark text-cream" : surface ? "bg-surface" : ""
      }`}
    >
      {band ? <CornerFlourish /> : null}
      <div className={`relative z-10 mx-auto max-w-3xl px-4 sm:px-6 ${band ? "" : ""}`}>
        <h2
          className={`text-center font-serif text-2xl sm:text-3xl md:text-4xl ${
            band ? "text-cream" : "text-ink"
          }`}
        >
          {title}
        </h2>
        <GoldDivider className="my-8" />
        <div
          className={`space-y-6 text-sm leading-relaxed sm:text-base ${
            band ? "text-center text-cream/88" : "text-ink-muted"
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

function CornerFlourish() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 opacity-20 sm:h-64 sm:w-64"
    >
      <Image
        src="/images/corner-flourish-gold.png"
        alt=""
        fill
        sizes="256px"
        className="object-contain object-left-bottom"
      />
    </div>
  );
}