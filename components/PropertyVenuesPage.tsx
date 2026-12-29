"use client";

import Image from "next/image";
import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";
import type { PropertyVenueSpace } from "@/lib/properties/types";
import { PropertyPageCta } from "./PropertyPageCta";
import { SectionHeading } from "./ui/SectionHeading";

const pageContainer = "mx-auto w-[92%] min-w-0 sm:w-[80%]";

export function PropertyVenuesPage() {
  const { slug, venuesPage, ctaBanner } = usePropertyContent();

  if (!venuesPage) {
    return (
      <main className="bg-surface px-4 py-24 text-center sm:px-6">
        <p className="text-ink-muted">Venues page content is not available for this property.</p>
        <Link href={`/${slug}`} className="btn-outline-olive mt-6 inline-flex text-sm">
          Back to home
        </Link>
      </main>
    );
  }

  const contactHref = `/${slug}/contact`;
  const bannerImage = venuesPage.spaces[0]?.image ?? "/images/venue-hall.jpg";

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
          <p className="pill-badge">{venuesPage.banner.eyebrow}</p>
          <h1 className="mt-6 font-serif text-3xl leading-[1.12] text-cream sm:text-4xl md:text-5xl">
            {venuesPage.banner.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-cream/85 sm:text-base">
            {venuesPage.banner.subtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 text-center sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={venuesPage.intro.eyebrow}
            title={venuesPage.intro.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-sm text-ink-muted sm:text-base">
            {venuesPage.intro.body}
          </p>
        </div>
      </section>

      <section className="bg-cream/40 py-14 sm:py-16">
        <div className={`space-y-14 px-4 sm:space-y-20 sm:px-6 ${pageContainer}`}>
          {venuesPage.spaces.map((space, index) => (
            <VenueSpaceCard
              key={space.id}
              space={space}
              contactHref={contactHref}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-ink/8 bg-cream pattern-grid py-14 sm:py-16">
        <div className={`px-4 text-center sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={venuesPage.gallery.eyebrow}
            title={venuesPage.gallery.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-sm text-ink-muted sm:text-base">
            {venuesPage.gallery.intro}
          </p>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
            {venuesPage.gallery.images.map((img) => (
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
        title={venuesPage.plan.title}
        line1={venuesPage.plan.subtitle}
        primaryCta={venuesPage.plan.cta}
        secondaryCta={ctaBanner.secondaryCta}
        primaryHref={contactHref}
      />
    </main>
  );
}

function VenueSpaceCard({
  space,
  contactHref,
  reverse,
}: {
  space: PropertyVenueSpace;
  contactHref: string;
  reverse: boolean;
}) {
  return (
    <article className="card-soft overflow-hidden">
      <div
        className={`grid gap-0 lg:grid-cols-2 lg:items-stretch ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative min-h-[280px] lg:min-h-[400px]">
          <Image
            src={space.image}
            alt={space.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute right-4 bottom-4 rounded-2xl bg-olive-dark/90 px-4 py-3 text-center text-cream backdrop-blur-md">
            <p className="text-[10px] tracking-[0.2em] uppercase opacity-80">Capacity</p>
            <p className="mt-1 text-sm font-semibold sm:text-base">{space.capacity}</p>
          </div>
        </div>
        <div className="flex flex-col p-8 sm:p-10 lg:p-12">
          <p className="text-center text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase lg:text-left">
            {space.eyebrow}
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-ink sm:text-3xl lg:text-left">
            {space.title}
          </h2>
          <p className="mt-5 text-center text-sm leading-relaxed text-ink-muted lg:text-left">
            {space.description}
          </p>
          <div className="mt-8">
            <h3 className="text-center text-sm font-semibold text-olive-dark lg:text-left">
              Ideal For
            </h3>
            <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
              {space.idealFor.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-ink/10 bg-cream px-3 py-1.5 text-xs text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {space.highlights?.length ? (
            <ul className="mt-6 space-y-1 text-center text-sm font-medium text-olive-dark lg:text-left">
              {space.highlights.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : null}
          <div className="mt-8 flex justify-center lg:justify-start">
            <Link href={contactHref} className="btn-primary inline-flex text-sm">
              {space.cta}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}