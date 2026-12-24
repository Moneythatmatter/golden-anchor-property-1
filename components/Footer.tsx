"use client";

import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";
import { propertyList } from "@/lib/properties";
import { Logo } from "./Logo";

export function Footer() {
  const { slug, site } = usePropertyContent();

  return (
    <footer className="bg-[#500b22] pb-8 pt-16 text-cream/85 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo variant="footer" brand="property" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/70">
              Maritime heritage hospitality on Odisha&apos;s coast — rooms, dining,
              and gathering spaces with a steady Golden Anchor welcome.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 transition hover:text-gold-light"
              >
                <span className="text-gold-light/80" aria-hidden>
                  ☎
                </span>
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block transition hover:text-gold-light"
              >
                {site.email}
              </a>
            </div>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-cream/50">
              {site.address}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-cream uppercase">
              Properties
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {propertyList.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className={`transition hover:translate-x-0.5 hover:text-gold-light ${
                      p.slug === slug ? "text-gold-light" : "text-cream/70"
                    }`}
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-cream uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-cream/70 hover:text-gold-light">
                  Group site
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-cream/70 hover:text-gold-light">
                  About Golden Anchor
                </Link>
              </li>
              <li>
                <Link href={`/${slug}/contact`} className="text-cream/70 hover:text-gold-light">
                  Contact & Book
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/45 sm:flex-row">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>
            Powered by{" "}
            <a href="https://ritgb.com" className="text-gold-light hover:underline">
              RITGB
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}