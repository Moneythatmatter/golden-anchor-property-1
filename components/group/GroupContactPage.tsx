"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { groupProperties, groupSite } from "@/lib/group-content";
import { propertyList } from "@/lib/properties";
import { GoldDivider } from "../ui/GoldDivider";

export function GroupContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const topic = String(data.get("topic") ?? "General enquiry");
    const property = String(data.get("property") ?? "Not specified");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Golden Anchor — ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\nProperty: ${property}\n\n${message}`,
    );

    window.location.href = `mailto:${groupSite.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-olive-dark pt-24 pb-14 text-cream sm:pt-28 sm:pb-16">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-pool.jpg"
            alt=""
            fill
            className="object-cover opacity-35"
            sizes="100vw"
            priority
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/90 via-olive-dark/75 to-olive-dark/92" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="pill-badge">Contact</p>
          <h1 className="mt-6 font-serif text-3xl sm:text-4xl md:text-5xl">
            We&apos;re Here to Welcome You
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-cream/85 sm:text-base">
            Reservations, events, dining, or questions about Paradeep and Dhamara —
            write to us and our team will respond as soon as we can.
          </p>
          <GoldDivider className="mx-auto mt-8 max-w-xs opacity-80" />
        </div>
      </section>

      <section className="bg-cream pattern-grid px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5 lg:gap-14">
          <aside className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-olive-dark">Reach us directly</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li>
                <p className="text-xs font-semibold tracking-wide text-gold-dark uppercase">
                  Phone
                </p>
                <a
                  href={`tel:${groupSite.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-ink transition hover:text-olive-dark"
                >
                  {groupSite.phone}
                </a>
              </li>
              <li>
                <p className="text-xs font-semibold tracking-wide text-gold-dark uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${groupSite.email}`}
                  className="mt-1 block text-ink transition hover:text-olive-dark"
                >
                  {groupSite.email}
                </a>
              </li>
              <li>
                <p className="text-xs font-semibold tracking-wide text-gold-dark uppercase">
                  Locations
                </p>
                <p className="mt-1 leading-relaxed text-ink-muted">{groupSite.address}</p>
              </li>
            </ul>

            <p className="mt-10 text-xs font-semibold tracking-[0.2em] text-ink-muted uppercase">
              By property
            </p>
            <ul className="mt-4 space-y-3">
              {groupProperties.map((p) => (
                <li key={p.href}>
                  <Link
                    href={`${p.href}/contact`}
                    className="group block rounded-2xl border border-ink/8 bg-surface p-4 transition hover:border-gold/30 hover:shadow-[0_8px_28px_rgb(77_6_28/0.08)]"
                  >
                    <span className="block font-serif text-base text-olive-dark group-hover:text-gold-dark">
                      {p.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-muted">{p.location}</span>
                    <span className="mt-2 inline-block text-[0.65rem] font-semibold tracking-wide text-gold uppercase">
                      Property contact →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          <div className="card-soft p-6 sm:p-8 lg:col-span-3 lg:p-10">
            <h2 className="font-serif text-2xl text-ink">Send a message</h2>
            <p className="mt-2 text-sm text-ink-muted">
              Share your enquiry — your email app will open with the details ready to
              send to {groupSite.email}.
            </p>

            {sent ? (
              <p className="mt-6 rounded-2xl border border-gold/25 bg-cream px-4 py-3 text-sm text-ink">
                Thank you — your email client should have opened. If not, write to us
                at{" "}
                <a href={`mailto:${groupSite.email}`} className="text-gold-dark underline">
                  {groupSite.email}
                </a>
                .
              </p>
            ) : null}

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <ContactField label="Full name" id="name" name="name" required />
                <ContactField label="Phone" id="phone" name="phone" type="tel" />
              </div>
              <ContactField label="Email" id="email" name="email" type="email" required />
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="topic" className="text-xs font-semibold text-ink-muted">
                    Topic
                  </label>
                  <select
                    id="topic"
                    name="topic"
                    className="mt-2 w-full rounded-2xl border border-ink/12 bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-gold-dark/40 focus:ring-2 focus:ring-gold/20"
                    defaultValue="Room reservation"
                  >
                    <option>Room reservation</option>
                    <option>Event / venue</option>
                    <option>Dining</option>
                    <option>Group / corporate stay</option>
                    <option>General enquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="property" className="text-xs font-semibold text-ink-muted">
                    Property
                  </label>
                  <select
                    id="property"
                    name="property"
                    className="mt-2 w-full rounded-2xl border border-ink/12 bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-gold-dark/40 focus:ring-2 focus:ring-gold/20"
                    defaultValue=""
                  >
                    <option value="">Not sure yet</option>
                    {propertyList.map((p) => (
                      <option key={p.slug} value={p.shortName}>
                        {p.shortName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-semibold text-ink-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Dates, group size, event plans, or anything we should know…"
                  className="mt-2 w-full resize-y rounded-2xl border border-ink/12 bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 outline-none focus:border-gold-dark/40 focus:ring-2 focus:ring-gold/20"
                />
              </div>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactField({
  label,
  id,
  name,
  type = "text",
  required,
}: {
  label: string;
  id: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold text-ink-muted">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-2xl border border-ink/12 bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-gold-dark/40 focus:ring-2 focus:ring-gold/20"
      />
    </div>
  );
}