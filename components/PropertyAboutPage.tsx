"use client";

import Image from "next/image";
import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";
import { GuestStoriesSection } from "./GuestStoriesSection";
import { PropertyFactsSection } from "./PropertyFactsSection";
import { PropertyPageCta } from "./PropertyPageCta";
import { SectionHeading } from "./ui/SectionHeading";

const pageContainer = "mx-auto w-[92%] min-w-0 sm:w-[80%]";

export function PropertyAboutPage() {
  const { slug, aboutPage, roomsPage, distances, testimonials } = usePropertyContent();

  if (!aboutPage) {
    return (
      <main className="bg-surface px-4 py-24 text-center sm:px-6">
        <p className="text-ink-muted">About page content is not available for this property.</p>
        <Link href={`/${slug}`} className="btn-outline-olive mt-6 inline-flex text-sm">
          Back to home
        </Link>
      </main>
    );
  }

  const base = `/${slug}`;
  const bannerImage = aboutPage.banner.image ?? "/images/hero-pool.jpg";
  const bannerImageAlt = aboutPage.banner.imageAlt ?? "";
  const photoBanner = Boolean(aboutPage.banner.image);

  return (
    <main className="min-w-0 bg-surface">
      <section
        className={`relative isolate overflow-hidden bg-olive-dark pt-24 pb-16 sm:pt-28 sm:pb-20 ${
          photoBanner ? "min-h-[min(52vh,520px)] sm:min-h-[min(58vh,560px)]" : ""
        }`}
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={bannerImage}
            alt={bannerImageAlt}
            fill
            className={
              photoBanner
                ? "object-cover object-center brightness-[0.92] saturate-[1.05]"
                : "object-cover opacity-35"
            }
            sizes="100vw"
            priority
          />
        </div>
        <div
          className={
            photoBanner
              ? "pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/55 via-olive-dark/15 to-olive-dark/65"
              : "pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/90 via-olive-dark/75 to-olive-dark/92"
          }
          aria-hidden
        />
        <div className={`relative z-10 px-4 text-center sm:px-6 ${pageContainer}`}>
          <p className="pill-badge">{aboutPage.banner.eyebrow}</p>
          <h1
            className={`mt-6 font-serif text-3xl leading-[1.12] text-cream sm:text-4xl md:text-5xl ${
              photoBanner ? "text-shadow-hero" : ""
            }`}
          >
            {aboutPage.banner.title}
          </h1>
          <p
            className={`mx-auto mt-6 max-w-3xl text-sm leading-relaxed sm:text-base ${
              photoBanner ? "text-cream/95 text-shadow-hero" : "text-cream/85"
            }`}
          >
            {aboutPage.banner.subtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={aboutPage.story.eyebrow}
            title={aboutPage.story.title}
            titleAccent={aboutPage.story.titleAccent}
          />
          <div className="about-section-body mx-auto mt-4 max-w-3xl">
            {aboutPage.story.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <PropertyFactsSection
        eyebrow={aboutPage.facts.eyebrow}
        title={aboutPage.facts.title}
        rows={aboutPage.facts.rows}
      />

      <section className="border-y border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={aboutPage.philosophy.eyebrow}
            title={aboutPage.philosophy.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-sm text-ink-muted sm:text-base">
            {aboutPage.philosophy.intro}
          </p>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 sm:gap-5">
            {aboutPage.philosophy.pillars.map((pillar) => (
              <li key={pillar.title} className="about-leader-card text-center">
                <h3 className="font-serif text-xl text-olive-dark">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream pattern-grid py-14 sm:py-16">
        <div className={`px-4 sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={aboutPage.location.eyebrow}
            title={aboutPage.location.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-sm text-ink-muted sm:text-base">
            {aboutPage.location.intro}
          </p>
          <ul className="mx-auto mt-10 max-w-2xl space-y-3">
            {distances.map((d) => (
              <li
                key={d.place}
                className="flex flex-col items-center justify-between gap-1 rounded-2xl border border-ink/8 bg-surface px-4 py-3 text-center text-sm sm:flex-row sm:text-left"
              >
                <span className="text-ink">{d.place}</span>
                <span className="font-medium text-olive-dark">{d.distance}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GuestStoriesSection testimonials={testimonials} />

      <PropertyPageCta
        title={aboutPage.cta.title}
        line1={aboutPage.cta.subtitle}
        primaryCta={aboutPage.cta.primaryCta}
        secondaryCta={aboutPage.cta.secondaryCta}
        primaryHref={roomsPage ? `${base}/rooms` : `${base}#rooms`}
      />
    </main>
  );
}