"use client";

import Image from "next/image";
import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";
import type {
  PropertyDiscoverAttraction,
  PropertyDiscoverExcursion,
  PropertyDiscoverExperience,
} from "@/lib/properties/types";
import { PropertyPageCta } from "./PropertyPageCta";
import { SectionHeading } from "./ui/SectionHeading";

const pageContainer = "mx-auto w-[92%] min-w-0 sm:w-[80%]";

export function PropertyDiscoverPage() {
  const { slug, discoverPage, ctaBanner } = usePropertyContent();

  if (!discoverPage) {
    return (
      <main className="bg-surface px-4 py-24 text-center sm:px-6">
        <p className="text-ink-muted">Discover page content is not available for this property.</p>
        <Link href={`/${slug}`} className="btn-outline-olive mt-6 inline-flex text-sm">
          Back to home
        </Link>
      </main>
    );
  }

  const contactHref = `/${slug}/contact`;

  return (
    <main className="min-w-0 bg-surface">
      <section className="relative isolate overflow-hidden bg-olive-dark pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-pool.jpg"
            alt=""
            fill
            className="object-cover opacity-35"
            sizes="100vw"
            priority
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/90 via-olive-dark/75 to-olive-dark/92" />
        <div className={`relative z-10 px-4 text-center sm:px-6 ${pageContainer}`}>
          <p className="pill-badge">{discoverPage.banner.eyebrow}</p>
          <h1 className="mt-6 font-serif text-3xl leading-[1.12] text-cream sm:text-4xl md:text-5xl">
            {discoverPage.banner.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-cream/85 sm:text-base">
            {discoverPage.banner.subtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 text-center sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={discoverPage.character.eyebrow}
            title={discoverPage.character.title}
          />
          <div className="about-section-body mx-auto mt-4 max-w-3xl">
            {discoverPage.character.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-sm text-ink-muted sm:text-base">
                {p}
              </p>
            ))}
          </div>
          <dl className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {discoverPage.character.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-ink/10 bg-cream/60 px-4 py-3 text-center text-sm sm:text-left"
              >
                <dt className="text-xs font-semibold tracking-wide text-gold-dark uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-cream pattern-grid py-14 sm:py-16">
        <div className={`px-4 sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={discoverPage.mustVisit.eyebrow}
            title={discoverPage.mustVisit.title}
          />
          <ul className="mx-auto mt-12 max-w-5xl space-y-10">
            {discoverPage.mustVisit.attractions.map((place) => (
              <AttractionCard key={place.id} place={place} />
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 text-center sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={discoverPage.excursions.eyebrow}
            title={discoverPage.excursions.title}
          />
          <ul className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2">
            {discoverPage.excursions.items.map((item) => (
              <ExcursionCard key={item.id} item={item} />
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
            {discoverPage.excursions.disclaimer}
          </p>
        </div>
      </section>

      <section className="bg-cream/50 py-14 sm:py-16">
        <div className={`px-4 sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={discoverPage.experiences.eyebrow}
            title={discoverPage.experiences.title}
          />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {discoverPage.experiences.items.map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 text-center sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={discoverPage.gallery.eyebrow}
            title={discoverPage.gallery.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-sm text-ink-muted sm:text-base">
            {discoverPage.gallery.intro}
          </p>
          <p className="mt-6 px-2 text-xs font-semibold tracking-wide text-balance text-gold-dark uppercase">
            {discoverPage.gallery.categories.join(" · ")}
          </p>
          <ul className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
            {discoverPage.gallery.images.map((img) => (
              <li
                key={img.src + img.category}
                className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink/10 shadow-[0_12px_40px_rgb(77_6_28/0.06)]"
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="50vw" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-dark/85 to-transparent px-4 py-4 text-left">
                  <p className="text-xs font-semibold tracking-wide text-cream uppercase">
                    {img.category}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PropertyPageCta
        title={discoverPage.stay.title}
        line1={discoverPage.stay.body}
        primaryCta="Explore Our Rooms"
        secondaryCta={ctaBanner.secondaryCta}
        primaryHref={`/${slug}/rooms`}
      />
    </main>
  );
}

function ExperienceCard({ item }: { item: PropertyDiscoverExperience }) {
  return (
    <li className="overflow-hidden rounded-3xl border border-ink/10 bg-surface text-center shadow-[0_12px_40px_rgb(77_6_28/0.06)]">
      {item.image ? (
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={item.image}
            alt={item.imageAlt ?? item.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>
      ) : null}
      <div className="p-6 sm:p-8">
        <h3 className="font-serif text-lg text-olive-dark">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
      </div>
    </li>
  );
}

function ExcursionCard({ item }: { item: PropertyDiscoverExcursion }) {
  return (
    <li className="about-leader-card overflow-hidden p-0 text-left">
      {item.image ? (
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={item.image}
            alt={item.imageAlt ?? item.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>
      ) : null}
      <div className="p-6 sm:p-8">
        <h3 className="font-serif text-xl text-olive-dark">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
        <p className="mt-4 text-xs font-semibold tracking-wide text-gold-dark uppercase">
          Highlights
        </p>
        <ul className="mt-2 space-y-1 text-sm text-ink-muted">
          {item.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span aria-hidden className="text-gold">·</span>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function AttractionCard({ place }: { place: PropertyDiscoverAttraction }) {
  return (
    <li className="card-soft overflow-hidden text-left">
      {place.image ? (
        <div className="relative aspect-[21/9] w-full sm:aspect-[2.4/1]">
          <Image
            src={place.image}
            alt={place.imageAlt ?? place.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>
      ) : null}
      <div className="p-8 sm:p-10">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
          {place.eyebrow}
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-serif text-xl text-ink sm:text-2xl">{place.title}</h3>
          <p className="text-xs font-medium text-olive-dark sm:text-sm">
            Distance from Hotel: {place.distance}
          </p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">{place.description}</p>
        <p className="mt-5 text-xs font-semibold tracking-wide text-gold-dark uppercase">
          Highlights
        </p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {place.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-sm text-ink-muted">
              <span aria-hidden className="text-gold">·</span>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}