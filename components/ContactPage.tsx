"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { usePropertyContent } from "@/contexts/PropertyContext";
import { GoldDivider } from "./ui/GoldDivider";

export function ContactPage() {
  const { site } = usePropertyContent();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const topic = String(data.get("topic") ?? "General enquiry");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Golden Anchor — ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\n${message}`,
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <main>
      <section className="bg-[#500b22] px-4 pb-14 pt-28 text-center text-cream sm:px-6 sm:pb-16 sm:pt-32">
        <p className="text-xs font-semibold tracking-[0.32em] text-gold-light uppercase">
          Contact Us
        </p>
        <h1 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl">
          We&apos;re Here to Welcome You
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
          Reach out for reservations, events, dining, or any question about your stay at{" "}
          {site.name}.
        </p>
        <GoldDivider className="mx-auto mt-8 max-w-xs opacity-80" />
      </section>

      <section className="bg-cream pattern-grid px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-5 lg:gap-12">
          <aside className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-olive-dark">Get in touch</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li>
                <p className="text-xs font-semibold tracking-wide text-gold-dark uppercase">
                  Phone
                </p>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-ink transition hover:text-olive-dark"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <p className="text-xs font-semibold tracking-wide text-gold-dark uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 block text-ink transition hover:text-olive-dark"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <p className="text-xs font-semibold tracking-wide text-gold-dark uppercase">
                  Address
                </p>
                <p className="mt-1 leading-relaxed text-ink-muted">{site.address}</p>
              </li>
            </ul>
            <Link href="/" className="btn-outline-olive mt-8 inline-flex text-sm">
              ← Back to home
            </Link>
          </aside>

          <div className="card-soft p-6 sm:p-8 lg:col-span-3 lg:p-10">
            <h2 className="font-serif text-2xl text-ink">Send a message</h2>
            <p className="mt-2 text-sm text-ink-muted">
              Fill in the form and your email app will open with your message ready to
              send.
            </p>

            {sent ? (
              <p className="mt-6 rounded-2xl border border-gold/25 bg-cream px-4 py-3 text-sm text-ink">
                Thank you — your email client should have opened. If not, write to us
                at{" "}
                <a href={`mailto:${site.email}`} className="text-gold-dark underline">
                  {site.email}
                </a>
                .
              </p>
            ) : null}

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" id="name" name="name" required />
                <Field label="Phone" id="phone" name="phone" type="tel" />
              </div>
              <Field label="Email" id="email" name="email" type="email" required />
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
                  <option>General enquiry</option>
                </select>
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
                  placeholder="Tell us about your dates, group size, or event plans…"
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
    </main>
  );
}

function Field({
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