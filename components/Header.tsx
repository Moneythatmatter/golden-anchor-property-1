"use client";

import Link from "next/link";
import { usePropertyContent } from "@/contexts/PropertyContext";
import { Logo } from "./Logo";
import { PropertiesMenu } from "./PropertiesMenu";

export function Header() {
  const { slug, navLinks, site } = usePropertyContent();

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <Link href={`/${slug}`} className="flex h-full shrink-0 items-center">
          <Logo brand="property" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main">
          <PropertiesMenu currentSlug={slug} />
          <Link href="/" className="nav-link nav-link--dark">
            Group
          </Link>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link nav-link--dark">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={`/${slug}/contact`}
            className="site-header-cta hidden sm:inline-flex"
          >
            Book Now
            <span aria-hidden>→</span>
          </Link>
          <MobileNav slug={slug} navLinks={navLinks} />
        </div>
      </div>
      <p className="sr-only">{site.name}</p>
    </header>
  );
}

function MobileNav({
  slug,
  navLinks,
}: {
  slug: string;
  navLinks: readonly { href: string; label: string }[];
}) {
  return (
    <details className="relative lg:hidden">
      <summary className="site-header-menu-btn">
        <span className="sr-only">Menu</span>
        <MenuIcon />
      </summary>
      <div className="glass-light absolute top-full right-0 mt-2 w-56 rounded-2xl p-4 shadow-xl">
        <PropertiesMenu currentSlug={slug as "paradeep" | "dhamara"} variant="mobile" />
        <nav className="mt-2 flex flex-col gap-1 border-t border-ink/8 pt-2" aria-label="Mobile">
          <Link
            href="/"
            className="nav-link-mobile rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-cream"
          >
            Group site
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link-mobile rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-cream hover:text-olive-dark"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href={`/${slug}/contact`} className="btn-primary mt-3 w-full text-center text-xs">
          Book Now
        </Link>
      </div>
    </details>
  );
}

function MenuIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeWidth={1.5} d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}