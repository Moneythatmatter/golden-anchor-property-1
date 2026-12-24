import Image from "next/image";
import Link from "next/link";
import { groupProperties as properties } from "@/lib/group-content";
import { SectionHeading } from "../ui/SectionHeading";

export function Properties() {
  return (
    <section id="properties" data-scroll-section className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-scroll-item>
          <SectionHeading
            motion
            eyebrow="Our Properties"
          title="Two Places. Two Stories."
          titleAccent="One Golden Anchor."
            subtitle="From the bustling port town of Paradeep to the coastal setting of Dhamara, discover two Golden Anchor properties, each with a character shaped by its surroundings and a story of its own."
          />
        </div>

        <p className="mt-10 text-center" data-scroll-item>
          <Link href="#properties" className="btn-outline-olive text-xs sm:text-sm">
            Explore Hotel Golden Anchor
          </Link>
        </p>

        <ul className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10" data-scroll-stagger>
          {properties.map((property) => (
            <li key={property.name} data-scroll-item>
              <article className="heritage-card overflow-hidden p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.imageAlt}
                    fill
                    className="object-cover transition duration-500 hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-olive-dark/70 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 text-xs font-semibold tracking-[0.2em] text-cream/90 uppercase">
                    {property.location}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="font-serif text-2xl text-ink">{property.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {property.description}
                  </p>
                  <Link
                    href={property.href}
                    className="btn-gold mt-6 w-full text-center text-xs sm:w-auto"
                  >
                    Explore
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}