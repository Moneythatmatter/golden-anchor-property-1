"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { navLinks } from "@/lib/content";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/8 bg-cream py-3 shadow-[0_2px_20px_rgb(77_6_28/0.06)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 lg:gap-8 xl:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link nav-link--dark"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-olive-dark px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-cream uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-olive hover:shadow-[0_8px_28px_var(--glow)] sm:inline-flex"
          >
            Book Now
            <span aria-hidden>→</span>
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  return (
    <details className="relative xl:hidden">
      <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-olive-dark/20 text-olive-dark [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Menu</span>
        <MenuIcon />
      </summary>
      <div className="glass-light absolute top-full right-0 mt-2 w-56 rounded-2xl p-4 shadow-xl">
        <nav className="flex flex-col gap-1" aria-label="Mobile">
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
        <Link href="/contact" className="btn-primary mt-3 w-full text-center text-xs">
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