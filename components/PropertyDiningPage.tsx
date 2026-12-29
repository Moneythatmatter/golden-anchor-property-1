"use client";

import Image from "next/image";
import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";
import type { PropertyDiningVenue } from "@/lib/properties/types";
import { PropertyPageCta } from "./PropertyPageCta";
import { SectionHeading } from "./ui/SectionHeading";

const pageContainer = "mx-auto w-[92%] min-w-0 sm:w-[80%]";

export function PropertyDiningPage() {
  const { slug, diningPage, ctaBanner } = usePropertyContent();

  if (!diningPage) {
    return (
      <main className="bg-surface px-4 py-24 text-center sm:px-6">
        <p className="text-ink-muted">Dining page content is not available for this property.</p>
        <Link href={`/${slug}`} className="btn-outline-olive mt-6 inline-flex text-sm">
          Back to home
        </Link>
      </main>
    );
  }

  const contactHref = `/${slug}/contact`;
  const bannerImage = diningPage.restaurants.list[0]?.image ?? "/images/dining-bg.jpg";

  return (
    <main className="min-w-0 bg-surface">
      <section className="relative isolate overflow-hidden bg-olive-dark pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={bannerImage}
            alt=""
            fill
            className="object-cover opacity-35"
            sizes="100vw"
            priority
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/90 via-olive-dark/75 to-olive-dark/92" />
        <div className={`relative z-10 px-4 text-center sm:px-6 ${pageContainer}`}>
          <p className="pill-badge">{diningPage.banner.eyebrow}</p>
          <h1 className="mt-6 font-serif text-3xl leading-[1.12] text-cream sm:text-4xl md:text-5xl">
            {diningPage.banner.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-cream/85 sm:text-base">
            {diningPage.banner.subtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={diningPage.restaurants.eyebrow}
            title={diningPage.restaurants.title}
          />
          <ul className="mx-auto mt-12 max-w-5xl space-y-14 sm:space-y-16">
            {diningPage.restaurants.list.map((venue, index) => (
              <RestaurantCard
                key={venue.id}
                venue={venue}
                contactHref={contactHref}
                reverse={index % 2 === 1}
              />
            ))}
          </ul>
        </div>
      </section>

      {diningPage.bar ? (
        <section
          id="dealmaker"
          className="border-b border-ink/8 bg-cream pattern-grid py-14 sm:py-16"
        >
          <div className={`px-4 sm:px-6 ${pageContainer}`}>
            <p className="text-center text-xs font-semibold tracking-[0.28em] text-gold-dark uppercase">
              {diningPage.bar.eyebrow}
            </p>
            <div className="card-soft mx-auto mt-8 grid max-w-5xl overflow-hidden lg:grid-cols-2 lg:items-stretch">
              <div className="relative min-h-[260px] lg:min-h-[360px]">
                <Image
                  src={diningPage.bar.image}
                  alt={diningPage.bar.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-8 text-center sm:p-10 lg:text-left">
                <h2 className="font-serif text-2xl text-ink sm:text-3xl">{diningPage.bar.name}</h2>
                <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                  {diningPage.bar.description}
                </p>
                <div className="mt-8 flex justify-center lg:justify-start">
                  <Link href={contactHref} className="btn-primary inline-flex text-sm">
                    {diningPage.bar.cta}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-surface py-14 sm:py-16">
        <div className={`px-4 text-center sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={diningPage.gallery.eyebrow}
            title={diningPage.gallery.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-sm text-ink-muted sm:text-base">
            {diningPage.gallery.intro}
          </p>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
            {diningPage.gallery.images.map((img) => (
              <li
                key={img.src + img.alt}
                className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink/10 shadow-[0_12px_40px_rgb(77_6_28/0.06)]"
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PropertyPageCta
        title={diningPage.reserve.title}
        line1={diningPage.reserve.subtitle}
        primaryCta="Reserve Your Table"
        secondaryCta={ctaBanner.secondaryCta}
        primaryHref={contactHref}
      />
    </main>
  );
}

function RestaurantCard({
  venue,
  contactHref,
  reverse,
}: {
  venue: PropertyDiningVenue;
  contactHref: string;
  reverse: boolean;
}) {
  return (
    <li className="card-soft overflow-hidden">
      <div
        className={`grid gap-0 lg:grid-cols-2 lg:items-stretch ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative min-h-[260px] lg:min-h-[340px]">
          <Image
            src={venue.image}
            alt={venue.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center p-8 text-center sm:p-10 lg:text-left">
          <h3 className="font-serif text-2xl text-ink sm:text-3xl">{venue.name}</h3>
          <p className="mt-2 text-sm font-medium text-olive-dark">{venue.tagline}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">{venue.description}</p>
          {venue.cuisines ? (
            <p className="mt-4 text-xs font-semibold tracking-wide text-gold-dark uppercase">
              Cuisines: {venue.cuisines}
            </p>
          ) : null}
          <div className="mt-8 flex justify-center lg:justify-start">
            <Link href={contactHref} className="btn-primary inline-flex text-sm">
              {venue.cta}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}