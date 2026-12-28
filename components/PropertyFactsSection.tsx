"use client";

import { MandalaSideArt } from "./ui/MandalaSideArt";
import { SectionHeading } from "./ui/SectionHeading";

const pageContainer = "mx-auto w-[92%] min-w-0 sm:w-[80%]";

type FactRow = { feature: string; details: string };

type PropertyFactsSectionProps = {
  eyebrow: string;
  title: string;
  rows: readonly FactRow[];
};

export function PropertyFactsSection({ eyebrow, title, rows }: PropertyFactsSectionProps) {
  return (
    <section className="relative overflow-hidden bg-olive-dark py-10 sm:py-12">
      <MandalaSideArt side="left" />
      <MandalaSideArt side="right" />

      <div className={`relative z-10 px-4 text-center sm:px-6 ${pageContainer}`}>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          light
          className="[&>p]:mb-2 [&>h2]:text-2xl [&>h2]:sm:text-3xl [&>h2+*]:mt-4"
        />

        <ul className="mx-auto mt-6 flex max-w-3xl flex-col gap-2.5 sm:hidden">
          {rows.map((row) => (
            <li
              key={row.feature}
              className="property-fact-card flex gap-3.5 rounded-2xl border border-cream/10 bg-cream p-3.5 text-left shadow-[0_8px_28px_rgb(0_0_0/0.2)]"
            >
              <div className="property-fact-icon shrink-0" aria-hidden>
                <FactIcon feature={row.feature} />
              </div>
              <div className="min-w-0">
                <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-gold-dark uppercase">
                  {row.feature}
                </p>
                <p className="mt-1 text-sm leading-snug text-ink">{row.details}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="property-about-table-wrap mx-auto mt-6 hidden max-w-3xl overflow-hidden rounded-2xl border border-cream/10 bg-surface shadow-[0_16px_48px_rgb(0_0_0/0.25)] sm:block">
          <table className="property-about-table property-about-table--compact w-full text-left text-sm sm:text-base">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="property-about-table-row group">
                  <th scope="row">
                    <span className="flex items-center gap-3">
                      <span className="property-fact-icon property-fact-icon--sm" aria-hidden>
                        <FactIcon feature={row.feature} />
                      </span>
                      <span>{row.feature}</span>
                    </span>
                  </th>
                  <td>{row.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function FactIcon({ feature }: { feature: string }) {
  const key = feature.toLowerCase();
  const className = "h-5 w-5 text-gold";

  if (key.includes("room")) {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
        <path d="M4 20V10a2 2 0 012-2h12a2 2 0 012 2v10M4 20h16M8 20v-2M16 20v-2M8 8h8" />
      </svg>
    );
  }
  if (key.includes("restaurant") || key.includes("dining")) {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
        <path d="M8 4v8M6 4v4M10 4v4M16 4v16M14 4v4M18 4v4" />
      </svg>
    );
  }
  if (key.includes("bar")) {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
        <path d="M8 22h8M12 15v7M7 3h10l1 8H6l1-8z" />
      </svg>
    );
  }
  if (key.includes("banquet") || key.includes("event")) {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
        <path d="M4 20h16M6 20V10l6-6 6 6v10M10 20v-4h4v4" />
      </svg>
    );
  }
  if (key.includes("recreation") || key.includes("gym")) {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
        <path d="M6.5 6.5h11v11h-11zM4 9v6M20 9v6M9 4v16M15 4v16" />
      </svg>
    );
  }
  if (key.includes("location") || key.includes("year")) {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
        <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11zM12 11a2 2 0 100-4 2 2 0 000 4z" />
      </svg>
    );
  }
  if (key.includes("category")) {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    );
  }

  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
      <path d="M12 3l2.2 6.8H21l-5.5 4 2.1 6.7L12 16.5 6.4 20.5l2.1-6.7L3 9.8h6.8L12 3z" />
    </svg>
  );
}