import Image from "next/image";
import { stayKinds } from "@/lib/group-content";
import { SectionHeading } from "../ui/SectionHeading";

export function StayKinds() {
  return (
    <section
      id="stays"
      data-scroll-section
      className="section-stays-band relative overflow-hidden py-16 sm:pb-20 sm:pt-24"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-scroll-item>
          <SectionHeading
            motion
            light
            eyebrow="Stays"
          title="Find Your Kind of Stay"
          titleAccent="Across Paradeep & Dhamara."
            subtitle="Every journey has its own reason. From work and port visits to family time and coastal escapes, discover what brings people to Paradeep and Dhamara."
          />
        </div>

        <ul className="mt-12 flex flex-col gap-5 sm:gap-6" data-scroll-stagger>
          {stayKinds.map((item, index) => {
            const reverse = index % 2 === 1;
            return (
              <li key={item.title} data-scroll-item>
                <article
                  className={`stay-kind-row group flex overflow-hidden rounded-3xl border border-cream/15 ${
                    reverse
                      ? "stay-kind-row--reverse flex-col sm:flex-row-reverse"
                      : "flex-col sm:flex-row"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:h-auto sm:w-[46%] sm:min-h-[13rem] lg:min-h-[14.5rem]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, 480px"
                    />
                  </div>
                  <div className="stay-kind-row__content flex flex-1 flex-col justify-center px-6 py-6 sm:px-9 sm:py-8">
                    <h3 className="font-serif text-2xl text-cream sm:text-[1.75rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/78 sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}