"use client";

import Image from "next/image";
import { usePropertyContent } from "@/contexts/PropertyContext";
import { LocationPlaceIcon } from "./LocationPlaceIcon";
import { SectionHeading } from "./ui/SectionHeading";

export function Location() {
  const { location, distances, perks } = usePropertyContent();

  return (
    <section
      id="location"
      data-scroll-section
      className="section-dark relative overflow-x-hidden overflow-y-visible py-20 sm:py-28"
    >
      <MandalaSideArt side="left" />
      <MandalaSideArt side="right" />

      <div className="relative z-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            motion
            eyebrow={location.eyebrow}
            title={location.title}
            titleAccent={location.titleAccent}
            light
          />
          <p
            data-scroll-item
            className="mt-8 text-center text-sm leading-relaxed text-cream/75"
          >
            {location.intro}
          </p>
          <p
            data-scroll-item
            className="mt-4 text-center text-xs font-semibold tracking-[0.2em] text-gold-light uppercase"
          >
            Nearby Places
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {distances.map((d) => (
            <li
              key={d.place}
              data-scroll-item
              className="glass-dark flex flex-col items-center rounded-2xl px-6 py-8 text-center"
            >
              <LocationPlaceIcon place={d.place} />
              <p className="font-serif text-lg text-cream">{d.place}</p>
              <p className="font-stat mt-3 text-2xl text-gold-light sm:text-3xl">
                {d.distance}
              </p>
            </li>
          ))}
        </ul>

        <p
          data-scroll-item
          className="mx-auto mt-14 text-center text-xs font-semibold tracking-[0.2em] text-gold-light uppercase"
        >
          {location.perksTitle ?? "Guest Facilities"}
        </p>
        <ul className="mx-auto mt-6 flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-3 px-4 text-xs text-cream/70">
          {perks.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className="text-gold">✦</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MandalaSideArt({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 z-0 w-16 opacity-[0.22] sm:w-24 sm:opacity-[0.2] lg:w-28 lg:opacity-[0.18] ${
        isLeft ? "left-0" : "right-0"
      }`}
    >
      <div
        className={`absolute top-1/2 left-1/2 h-[min(100vh,760px)] w-[min(88vh,600px)] max-w-none -translate-x-1/2 -translate-y-1/2 ${
          isLeft ? "rotate-90" : "-rotate-90 -scale-x-100"
        }`}
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/mandala-gold.png"
            alt=""
            fill
            sizes="600px"
            className="object-contain object-center"
          />
        </div>
      </div>
    </div>
  );
}