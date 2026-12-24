import Link from "next/link";
import { groupProperties, groupSite } from "@/lib/group-content";
import { Logo } from "../Logo";

export function GroupFooter() {
  return (
    <footer id="contact" className="section-footer pb-8 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo variant="footer" brand="group" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/70">
              {groupSite.groupName} welcomes travellers to Paradeep and Dhamara with
              hospitality shaped by Odisha&apos;s maritime heritage.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={`tel:${groupSite.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 transition hover:text-gold-light"
              >
                <span className="text-gold-light/80" aria-hidden>
                  ☎
                </span>
                {groupSite.phone}
              </a>
              <a
                href={`mailto:${groupSite.email}`}
                className="block transition hover:text-gold-light"
              >
                {groupSite.email}
              </a>
            </div>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-cream/50">
              {groupSite.address}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-cream uppercase">
              Our Hotels
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {groupProperties.map((p) => (
                <li key={p.name}>
                  <Link
                    href={p.href}
                    className="text-cream/70 transition hover:translate-x-0.5 hover:text-gold-light"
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
                <Link href="/about" className="text-cream/70 hover:text-gold-light">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#stays" className="text-cream/70 hover:text-gold-light">
                  Stays
                </Link>
              </li>
              <li>
                <Link href="/#experiences" className="text-cream/70 hover:text-gold-light">
                  Dining & Events
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="text-cream/70 hover:text-gold-light">
                  Guest Reviews
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-cream/70 hover:text-gold-light">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream/70 hover:text-gold-light">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/45 sm:flex-row">
          <p>© 2026 {groupSite.groupName}. All rights reserved.</p>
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