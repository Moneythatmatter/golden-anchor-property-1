"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { roomAmenities, roomTypes } from "@/lib/content";
import { RoomAmenityIcon } from "./RoomAmenityIcon";
import { SectionHeading } from "./ui/SectionHeading";

type RoomKey = keyof typeof roomTypes;

export function Rooms() {
  const [active, setActive] = useState<RoomKey>("deluxe");
  const room = roomTypes[active];

  return (
    <>
      <section data-scroll-section className="bg-surface py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Accommodations"
            title="Rooms Designed for Rest,"
            titleAccent="Renewed Every Stay"
          />
          <p
            data-scroll-item
            className="mt-8 text-sm leading-relaxed text-ink-muted sm:text-base"
          >
            Choose from our Grand Deluxe or Grand Premium rooms — king-size comfort,
            modern amenities, and complimentary breakfast every morning.
          </p>
        </div>
      </section>

      <section id="rooms" data-scroll-section className="bg-surface pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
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
                <p className="text-[10px] tracking-[0.2em] uppercase opacity-80">From</p>
                <p className="font-stat text-3xl text-gold-light">₹{room.price}</p>
                <p className="text-xs opacity-70">{room.extra}</p>
              </div>
            </div>

            <div className="flex flex-col p-8 sm:p-10">
              <div className="mb-8 flex gap-3">
                {(Object.keys(roomTypes) as RoomKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActive(key)}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                      active === key
                        ? "bg-olive-dark text-cream"
                        : "border border-ink/15 text-ink-muted hover:border-gold"
                    }`}
                  >
                    {roomTypes[key].label}
                  </button>
                ))}
              </div>

              <h3 className="font-serif text-3xl text-ink sm:text-4xl">{room.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{room.description}</p>
              <p className="mt-4 font-serif text-xl text-gold-dark">{room.size}</p>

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
                href="/contact"
                className="btn-primary mt-10 inline-flex self-start text-sm sm:mt-12"
              >
                View All Rooms and Tariff
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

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
    </>
  );
}