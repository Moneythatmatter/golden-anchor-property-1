import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  aboutHorizonProperties,
  aboutLeadership,
} from "@/lib/group-content";
import { SectionHeading } from "../ui/SectionHeading";

const aboutContainer = "mx-auto w-[92%] min-w-0 sm:w-[80%]";

const heritageMilestones = [
  { year: "1984", label: "A vision in Paradeep" },
  { year: "1990", label: "Golden Anchor founded" },
  { year: "1999", label: "With guests through the cyclone" },
  { year: "2015", label: "Welcome extended to Dhamara" },
] as const;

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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/88 via-olive-dark/72 to-olive-dark/92" />
        <div className={`relative z-10 px-4 text-center sm:px-6 ${aboutContainer}`}>
          <p className="pill-badge">About Us</p>
          <h1 className="mt-6 font-serif text-3xl leading-[1.15] text-cream sm:text-4xl md:text-5xl">
            Born of the Sea.
            <span className="mt-2 block text-gold-light">Rooted in Odisha.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-cream/85 sm:text-base">
            Since 1990, steady hospitality shaped by Odisha&apos;s coastline and a
            promise the sea taught us never to break.
          </p>
        </div>
      </section>

      <article className="bg-surface">
        <section data-scroll-section className="border-b border-ink/8">
          <div
            className={`${aboutContainer} px-4 py-14 sm:px-6 sm:py-16`}
            data-scroll-item
          >
          <p className="about-lead text-center">
            Some hotels are built for a destination. Hotel Golden Anchor was built
            for a way of life. Our doors have opened onto Paradeep and Dhamara with
            warm familiarity and the conviction that you never abandon the people
            in your care.
          </p>
          </div>
        </section>

        <AboutSection id="heritage" eyebrow="Heritage" title="Our Maritime Story">
          <ul className="about-milestones" data-scroll-stagger>
            {heritageMilestones.map((m) => (
              <li key={m.year} data-scroll-item className="about-milestone">
                <span className="about-milestone__year">{m.year}</span>
                <span className="about-milestone__label">{m.label}</span>
              </li>
            ))}
          </ul>

          <div className="about-feature-image" data-scroll-item>
            <Image
              src="/images/hero-pool.jpg"
              alt="Coastal hospitality at Hotel Golden Anchor"
              fill
              className="object-cover"
              sizes="(max-width: 896px) 92vw, 80vw"
            />
          </div>

          <p>
            In 1984, two former Merchant Navy officers—Mr. Paulus and Captain
            Sodhi—looked at the growing port town of Paradeep and saw a simple
            need. Sailors and seafarers returning from long voyages deserved more
            than a place to sleep; they deserved a port of call that felt like home.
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
            It was never a policy—just the way we were raised by the sea.
          </p>
          <blockquote className="about-pull-quote">
            &ldquo;A captain never abandons his ship.&rdquo;
          </blockquote>
          <p>
            In 2015, we carried that spirit further north to the quiet shores of
            Dhamara, continuing a long-held ambition to offer a Golden Anchor
            welcome at every major port in Odisha.
          </p>
        </AboutSection>

        <AboutSection
          id="spirit"
          eyebrow="Philosophy"
          title="The Spirit of"
          titleAccent="Our Hospitality"
          variant="band"
        >
          <p className="text-base sm:text-lg">
            We believe true luxury is rarely loud. It lives in the quiet
            reassurance of being remembered, in unhurried service, and in the human
            touch that turns a routine stay into a familiar return.
          </p>
          <p>
            Whether a guest arrives off a vessel, steps out of a boardroom, or
            brings family to the coast, our attention stays personal, grounded,
            and genuine.
          </p>
        </AboutSection>

        <AboutSection id="leadership" eyebrow="People" title="Leadership">
          <p>
            Today, Hotel Golden Anchor is shaped by two steady hands. The warmth
            and everyday rhythm of our hotels are guided by Managing Director Mrs.
            Annapurna Dash, whose instinct for personal care defines the guest
            experience. Our future is steered by Chairman Mr. Amarendra Dash—a
            self-made, first-generation industrialist whose vision continues to
            bridge Odisha&apos;s heritage with its next chapter of growth.
          </p>
          <ul className="mx-auto mt-10 grid max-w-2xl gap-5 sm:grid-cols-2" data-scroll-stagger>
            {aboutLeadership.map((person) => (
              <li key={person.name} data-scroll-item>
                <div className="about-leader-card">
                  <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                    {person.role}
                  </p>
                  <h3 className="mt-3 font-serif text-xl text-olive-dark">{person.name}</h3>
                </div>
              </li>
            ))}
          </ul>
        </AboutSection>

        <AboutSection
          id="horizon"
          eyebrow="Looking Ahead"
          title="The Horizon Ahead"
          variant="pattern"
        >
          <p>
            As our story moves beyond port towns into leisure, wellness, and urban
            retreats, our compass remains unchanged. The Golden Anchor family will
            grow across Odisha with new addresses and the same steady welcome.
          </p>
          <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2" data-scroll-stagger>
            {aboutHorizonProperties.map((item) => (
              <li key={item} data-scroll-item className="about-horizon-card">
                <span className="text-gold" aria-hidden>
                  ◇
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <blockquote className="ornate-quote mx-auto mt-12 max-w-xl px-6 py-8 text-center font-serif text-xl italic text-ink sm:text-2xl">
            Different landscapes. New horizons.
            <span className="mt-2 block text-gold-dark">The same steady anchor.</span>
          </blockquote>
          <div className="mt-12 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:mx-auto sm:flex-row sm:items-center sm:gap-4">
            <Link href="/#properties" className="btn-primary w-full text-xs sm:w-auto sm:text-sm">
              Our current properties
              <span aria-hidden>→</span>
            </Link>
            <Link href="/contact" className="btn-outline-olive w-full text-xs sm:w-auto sm:text-sm">
              Get in touch
            </Link>
          </div>
        </AboutSection>
      </article>
    </>
  );
}

function AboutSection({
  id,
  eyebrow,
  title,
  titleAccent,
  children,
  variant = "default",
}: {
  id: string;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  children: ReactNode;
  variant?: "default" | "band" | "pattern";
}) {
  const band = variant === "band";
  const pattern = variant === "pattern";

  return (
    <section
      id={id}
      data-scroll-section
      className={`py-14 sm:py-16 ${
        band
          ? "relative overflow-hidden bg-olive-dark text-cream"
          : pattern
            ? "bg-cream pattern-grid"
            : "border-t border-ink/8 bg-surface"
      }`}
    >
      {band ? (
        <>
          <CornerFlourish corner="bottom-left" />
          <CornerFlourish corner="top-right" />
        </>
      ) : null}
      <div className={`relative z-10 px-4 sm:px-6 ${aboutContainer}`}>
        <div data-scroll-item>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            titleAccent={titleAccent}
            light={band}
            className={band ? "[&_p]:text-cream/80" : ""}
          />
        </div>
        <div
          className={`about-section-body mt-2 ${
            band ? "text-cream/88" : "text-ink-muted"
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

function CornerFlourish({ corner }: { corner: "bottom-left" | "top-right" }) {
  const bottomLeft = corner === "bottom-left";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 h-48 w-48 opacity-[0.22] sm:h-64 sm:w-64 ${
        bottomLeft ? "bottom-0 left-0" : "top-0 right-0 rotate-180"
      }`}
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