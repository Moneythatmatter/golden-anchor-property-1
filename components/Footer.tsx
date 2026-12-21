import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/content";

const explore = ["Accommodations", "Dining", "Events & Venues", "Offers & Packages"];
const experience = ["Heritage Tours", "Spa & Wellness", "Cultural Programs", "Temple Darshan"];
const information = ["About Golden Anchor", "Careers", "Press & Media", "Contact Us"];

export function Footer() {
  return (
    <footer id="blog" className="bg-[#500b22] pb-8 pt-16 text-cream/85 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="pl-14 sm:pl-0 lg:col-span-5">
            <Logo variant="footer" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/70">
              A heritage sanctuary in Puri where timeless elegance meets warm Indian
              hospitality — minutes from the temple and the sea.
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

          <div className="lg:col-span-2">
            <FooterCol title="Explore" items={explore} />
          </div>
          <div className="lg:col-span-2">
            <FooterCol title="Experience" items={experience} />
          </div>
          <div className="lg:col-span-3">
            <FooterCol title="Information" items={information} />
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

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.2em] text-cream uppercase">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((item) => (
          <li key={item}>
            <Link
              href="/contact"
              className="text-cream/70 transition hover:translate-x-0.5 hover:text-gold-light"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}