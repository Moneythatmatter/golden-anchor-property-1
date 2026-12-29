import Image from "next/image";
import { diningHighlights } from "@/lib/group-content";
import { SectionHeading } from "../ui/SectionHeading";

const experienceTags: Record<(typeof diningHighlights)[number]["id"], string> = {
  dining: "Dining",
  celebrations: "Events",
  meetings: "Business",
  bar: "Paradeep",
  gym: "Wellness",
};

export function DiningExperiences() {
  return (
    <section
      id="experiences"
      data-scroll-section
      className="bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-scroll-item>
          <SectionHeading
            motion
            eyebrow="Dining & Experiences"
          title="Good Food. Memorable Gatherings."
          titleAccent="Experiences to Savour."
            subtitle="From relaxed dining and good food to family celebrations and business gatherings, discover more ways to make your time at Golden Anchor memorable."
          />
        </div>

        <ul
          className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          data-scroll-stagger
        >
          {diningHighlights.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ExperienceCard({ item }: { item: (typeof diningHighlights)[number] }) {
  return (
    <li
      id={
        item.id === "celebrations"
          ? "experiences-celebrations"
          : item.id === "meetings"
            ? "experiences-meetings"
            : undefined
      }
      className="group min-w-0 list-none"
      data-scroll-item
    >
      <article className="experience-card">
        <div className="experience-card__media">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-dark/90 via-olive-dark/35 to-transparent"
            aria-hidden
          />
          <p className="absolute top-4 left-4 rounded-full border border-cream/30 bg-olive-dark/45 px-3 py-1 text-[0.6rem] font-semibold tracking-[0.18em] text-cream/95 uppercase backdrop-blur-sm">
            {experienceTags[item.id]}
          </p>
          <h3 className="experience-card__title absolute right-5 bottom-5 left-5 text-cream sm:right-6 sm:bottom-6 sm:left-6">
            {item.title}
          </h3>
        </div>
        <div className="experience-card__body">
          <p className="text-left text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
            {item.text}
          </p>
        </div>
      </article>
    </li>
  );
}