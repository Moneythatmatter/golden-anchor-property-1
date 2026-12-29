"use client";

import Image from "next/image";
import Link from "next/link";
import { BOOKING_ENGINE_URL } from "@/lib/booking";
import { usePropertyContent } from "@/contexts/PropertyContext";
import type { PropertyRoomsPageRoom } from "@/lib/properties/types";
import { PropertyPageCta } from "./PropertyPageCta";
import { SectionHeading } from "./ui/SectionHeading";

const pageContainer = "mx-auto w-[92%] min-w-0 sm:w-[80%]";

export function PropertyRoomsPage() {
  const { slug, roomsPage } = usePropertyContent();

  if (!roomsPage) {
    return (
      <main className="bg-surface px-4 py-24 text-center sm:px-6">
        <p className="text-ink-muted">Rooms page content is not available for this property.</p>
        <Link href={`/${slug}`} className="btn-outline-olive mt-6 inline-flex text-sm">
          Back to home
        </Link>
      </main>
    );
  }

  const base = `/${slug}`;
  const contactHref = `${base}/contact`;
  const bannerImage = roomsPage.rooms[0]?.image ?? "/images/room-luxury.jpg";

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
          <p className="pill-badge">{roomsPage.banner.eyebrow}</p>
          <h1 className="mt-6 font-serif text-3xl leading-[1.12] text-cream sm:text-4xl md:text-5xl">
            {roomsPage.banner.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-cream/85 sm:text-base">
            {roomsPage.banner.subtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/8 bg-surface py-14 sm:py-16">
        <div className={`px-4 text-center sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={roomsPage.intro.eyebrow}
            title={roomsPage.intro.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-sm text-ink-muted sm:text-base">
            {roomsPage.intro.body}
          </p>
        </div>
      </section>

      <section className="bg-cream/40 py-14 sm:py-16">
        <div className={`space-y-14 px-4 sm:space-y-20 sm:px-6 ${pageContainer}`}>
          {roomsPage.rooms.map((room, index) => (
            <RoomDetail
              key={room.id}
              room={room}
              contactHref={contactHref}
              reverse={index % 2 === 1}
            />
          ))}
          {roomsPage.rooms.some((room) => room.tariff.includes("*")) ? (
            <p className="text-center text-xs text-ink-muted">
              * Tariff is indicative and may vary by season and availability. Please contact
              reservations for current rates.
            </p>
          ) : null}
        </div>
      </section>

      <section className="border-y border-ink/8 bg-cream pattern-grid py-14 sm:py-16">
        <div className={`px-4 sm:px-6 ${pageContainer}`}>
          <SectionHeading
            eyebrow={roomsPage.facilities.eyebrow}
            title={roomsPage.facilities.title}
          />
          <p className="about-section-body mx-auto mt-4 max-w-3xl text-center text-sm text-ink-muted sm:text-base">
            {roomsPage.facilities.intro}
          </p>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2">
            {roomsPage.facilities.groups.map((group) => (
              <li
                key={group.title}
                className="rounded-3xl border border-ink/10 bg-surface p-6 text-center shadow-[0_12px_40px_rgb(77_6_28/0.06)] sm:p-8"
              >
                <h3 className="font-serif text-lg text-olive-dark sm:text-xl">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-ink-muted">
            {roomsPage.facilities.footnote}
          </p>
        </div>
      </section>

      <PropertyPageCta
        title={roomsPage.reserve.title}
        titleAccent={roomsPage.reserve.titleAccent}
        line1={roomsPage.reserve.subtitle}
        line2={roomsPage.reserve.line2}
        primaryCta={roomsPage.reserve.primaryCta}
        secondaryCta={roomsPage.reserve.secondaryCta}
        primaryHref={contactHref}
      />
    </main>
  );
}

function RoomDetail({
  room,
  contactHref,
  reverse,
}: {
  room: PropertyRoomsPageRoom;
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
        <div className="relative min-h-[280px] lg:min-h-[420px]">
          <Image
            src={room.image}
            alt={room.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col p-8 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
            {room.tagline}
          </p>
          <h2 className="mt-3 font-serif text-2xl text-ink sm:text-3xl">{room.name}</h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-ink-muted sm:justify-start sm:text-sm">
            <li>
              <span className="text-ink">Bed Type:</span> {room.bedType}
            </li>
            <li>
              <span className="text-ink">Occupancy:</span> {room.occupancy}
            </li>
            <li>
              <span className="text-ink">Tariff:</span> {room.tariff}
            </li>
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">{room.description}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-olive-dark">Room Features</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                {room.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span aria-hidden className="text-gold">
                      ·
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-olive-dark">Included</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                {room.included.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="text-gold">
                      ·
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-start">
            <Link
              href={BOOKING_ENGINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex w-full text-sm sm:w-auto"
            >
              Book Now
              <span aria-hidden>→</span>
            </Link>
            <Link
              href={contactHref}
              className="btn-outline-olive inline-flex w-full text-sm sm:w-auto"
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}