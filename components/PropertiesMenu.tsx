"use client";

import Image from "next/image";
import Link from "next/link";
import { propertyList } from "@/lib/properties";
import type { PropertySlug } from "@/lib/properties";

type PropertiesMenuProps = {
  currentSlug?: PropertySlug;
  variant?: "header" | "mobile";
};

export function PropertiesMenu({ currentSlug, variant = "header" }: PropertiesMenuProps) {
  const currentProperty = currentSlug
    ? propertyList.find((p) => p.slug === currentSlug)
    : undefined;
  const menuLabel = currentProperty?.shortName ?? "Properties";

  if (variant === "mobile") {
    return (
      <div className="space-y-1">
        <p className="px-3 pb-1 text-[0.65rem] font-semibold tracking-[0.2em] text-ink-muted uppercase">
          {menuLabel}
        </p>
        <ul className="space-y-1">
          {propertyList.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${p.slug}`}
                className={`properties-menu-item ${
                  currentSlug === p.slug ? "properties-menu-item--active" : ""
                }`}
              >
                <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-base leading-tight text-olive-dark">
                    {p.shortName}
                  </span>
                  <span className="block text-xs text-ink-muted">{p.location}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#properties"
          className="properties-menu-footer mx-1.5 mt-2 rounded-xl"
        >
          View all properties
          <span aria-hidden>→</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="group relative">
      <button
        type="button"
        className="nav-link nav-link--light nav-link--dropdown cursor-pointer appearance-none border-0 bg-transparent"
        aria-haspopup="menu"
        aria-label={
          currentProperty
            ? `${currentProperty.name} — switch property`
            : "Properties menu"
        }
      >
        {menuLabel}
        <ChevronDown className="nav-link-chevron h-2.5 w-2.5" />
      </button>
      <div
        className="invisible absolute top-full left-0 z-50 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
        role="presentation"
      >
        <div className="properties-menu-panel w-[min(19.5rem,calc(100vw-2rem))] sm:w-[21rem]" role="menu">
          <p className="properties-menu-eyebrow">Choose a destination</p>
          <ul className="space-y-0.5 p-2">
            {propertyList.map((p) => {
              const active = currentSlug === p.slug;
              return (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    role="menuitem"
                    className={`properties-menu-item group/item ${
                      active ? "properties-menu-item--active" : ""
                    }`}
                  >
                    <div className="relative h-14 w-[4.25rem] shrink-0 overflow-hidden rounded-xl shadow-[0_4px_14px_rgb(0_0_0/0.12)] ring-1 ring-ink/8">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-300 group-hover/item:scale-105"
                        sizes="68px"
                      />
                    </div>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[1.05rem] leading-snug text-olive-dark">
                        {p.shortName}
                      </span>
                      <span className="block text-[0.7rem] text-ink-muted">
                        {p.location}, Odisha
                      </span>
                      <span className="mt-0.5 block text-[0.65rem] font-medium tracking-wide text-gold uppercase">
                        {p.tagline}
                      </span>
                    </span>
                    <span
                      className="shrink-0 translate-x-1 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                      aria-hidden
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/#properties" className="properties-menu-footer" role="menuitem">
            View all properties
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="currentColor" aria-hidden>
      <path d="M2.5 4.5 6 8l3.5-3.5H2.5Z" />
    </svg>
  );
}