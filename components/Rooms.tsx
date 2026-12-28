"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePropertyContent } from "@/contexts/PropertyContext";
import type { PropertyRoom } from "@/lib/properties/types";
import { RoomAmenityIcon } from "./RoomAmenityIcon";
import { SectionHeading } from "./ui/SectionHeading";

export function Rooms() {
  const { slug, rooms, roomsPage, roomAmenities } = usePropertyContent();
  const roomsListingHref = roomsPage ? `/${slug}/rooms` : `/${slug}/contact`;
  const [active, setActive] = useState(0);

  return (
    <>
      <section data-scroll-section className="bg-surface py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            motion
            eyebrow={rooms.eyebrow}
            title={rooms.title}
            titleAccent={rooms.titleAccent}
          />
          <p
            data-scroll-item
            className="mt-8 text-sm leading-relaxed text-ink-muted sm:text-base"
          >
            {rooms.intro}
          </p>
        </div>
      </section>

      <section id="rooms" data-scroll-section className="bg-surface pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          {rooms.layout === "stacked" ? (
            rooms.list.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                ctaHref={roomsListingHref}
                ctaLabel={rooms.ctaLabel}
              />
            ))
          ) : (
            <RoomTabs
              rooms={rooms.list}
              active={active}
              setActive={setActive}
              ctaHref={roomsListingHref}
              ctaLabel={rooms.ctaLabel}
            />
          )}
        </div>
      </section>

      {roomAmenities.length > 0 ? (
        <section className="border-y border-ink/8 bg-cream py-10">
          <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4 text-center">
            {roomAmenities.map((label) => (
              <li key={label} className="flex flex-col items-center gap-3">
                <RoomAmenityIcon label={label} />
                <span className="max-w-[7rem] text-xs font-medium leading-snug text-ink-muted">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}

function RoomCard({
  room,
  ctaHref,
  ctaLabel,
}: {
  room: PropertyRoom;
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <article
      data-scroll-item
      className="card-soft grid gap-10 overflow-hidden lg:grid-cols-2 lg:items-stretch"
    >
      <div className="relative m-4 min-h-[280px] overflow-hidden rounded-3xl lg:m-6 lg:min-h-[calc(100%-3rem)]">
        <Image
          src={room.image}
          alt={room.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute right-4 bottom-4 rounded-2xl bg-olive-dark/90 px-5 py-4 text-center text-cream backdrop-blur-md">
          <p className="font-stat text-xl text-gold-light sm:text-2xl">{room.price}</p>
        </div>
      </div>

      <div className="flex flex-col p-8 sm:p-10">
        <h3 className="font-serif text-3xl text-ink sm:text-4xl">{room.name}</h3>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">{room.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {room.amenities.map((a) => (
            <span
              key={a}
              className="rounded-full border border-ink/10 bg-cream px-4 py-2 text-xs text-ink-muted"
            >
              {a}
            </span>
          ))}
        </div>
        <Link
          href={ctaHref}
          className="btn-primary mt-10 inline-flex self-start text-sm sm:mt-12"
        >
          {ctaLabel}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}

function RoomTabs({
  rooms,
  active,
  setActive,
  ctaHref,
  ctaLabel,
}: {
  rooms: readonly PropertyRoom[];
  active: number;
  setActive: (i: number) => void;
  ctaHref: string;
  ctaLabel: string;
}) {
  const room = rooms[active];
  if (!room) return null;

  return (
    <div
      data-scroll-item
      className="card-soft grid gap-10 overflow-hidden lg:grid-cols-2 lg:items-stretch"
    >
      <div className="relative m-4 min-h-[280px] overflow-hidden rounded-3xl lg:m-6 lg:min-h-[calc(100%-3rem)]">
        <Image
          key={room.image}
          src={room.image}
          alt={room.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute right-4 bottom-4 rounded-2xl bg-olive-dark/90 px-5 py-4 text-center text-cream backdrop-blur-md">
          <p className="text-[10px] tracking-[0.2em] uppercase opacity-80">Tariff</p>
          <p className="font-stat text-xl text-gold-light sm:text-2xl">{room.price}</p>
          {room.extra ? <p className="text-xs opacity-70">{room.extra}</p> : null}
        </div>
      </div>

      <div className="flex flex-col p-8 sm:p-10">
        <div className="mb-8 flex flex-wrap gap-3">
          {rooms.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                active === i
                  ? "bg-olive-dark text-cream"
                  : "border border-ink/15 text-ink-muted hover:border-gold"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <h3 className="font-serif text-3xl text-ink sm:text-4xl">{room.name}</h3>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">{room.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {room.amenities.map((a) => (
            <span
              key={a}
              className="rounded-full border border-ink/10 bg-cream px-4 py-2 text-xs text-ink-muted"
            >
              {a}
            </span>
          ))}
        </div>

        <Link
          href={ctaHref}
          className="btn-primary mt-10 inline-flex self-start text-sm sm:mt-12"
        >
          {ctaLabel}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}