"use client";

import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";

export type PropertyPageCtaProps = {
  title: string;
  titleAccent?: string;
  line1: string;
  line2?: string;
  primaryCta: string;
  secondaryCta: string;
  primaryHref?: string;
  secondaryHref?: string;
  id?: string;
};

/** Bottom-of-page CTA band matching the property home `CtaBanner` (no phone/email text). */
export function PropertyPageCta({
  title,
  titleAccent,
  line1,
  line2,
  primaryCta,
  secondaryCta,
  primaryHref,
  secondaryHref,
  id,
}: PropertyPageCtaProps) {
  const { slug, site } = usePropertyContent();
  const bookHref = primaryHref ?? `/${slug}/contact`;
  const callHref = secondaryHref ?? `tel:${site.phone.replace(/\s/g, "")}`;

  return (
    <section
      id={id}
      className="bg-cream pattern-grid border-y border-ink/10 py-20 text-center sm:py-24"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h2 className="font-serif text-3xl text-ink sm:text-4xl">
          <span className="block">{title}</span>
          {titleAccent ? <span className="block">{titleAccent}</span> : null}
        </h2>
        <p className="mt-6 text-sm leading-relaxed text-ink-muted">{line1}</p>
        {line2 ? <p className="mt-2 text-sm text-ink-muted/90">{line2}</p> : null}
        <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <Link
            href={bookHref}
            className="btn-primary w-full text-center text-xs sm:w-auto sm:text-sm"
          >
            {primaryCta}
          </Link>
          {secondaryHref?.startsWith("/") ? (
            <Link
              href={secondaryHref}
              className="btn-outline-olive w-full text-center text-xs sm:w-auto sm:text-sm"
            >
              {secondaryCta}
            </Link>
          ) : (
            <a
              href={callHref}
              className="btn-outline-olive w-full text-center text-xs sm:w-auto sm:text-sm"
            >
              {secondaryCta}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}