import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog-content";
import { GoldDivider } from "../ui/GoldDivider";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-olive-dark pt-24 pb-12 text-cream sm:pt-28 sm:pb-14">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={post.image}
            alt=""
            fill
            className="object-cover opacity-35"
            sizes="100vw"
            priority
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/92 via-olive-dark/80 to-olive-dark/95" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/blog"
            className="text-xs font-semibold tracking-[0.2em] text-cream/70 uppercase transition hover:text-gold-light"
          >
            ← All stories
          </Link>
          <p className="mt-6 text-[0.65rem] font-semibold tracking-[0.22em] text-gold-light uppercase">
            {post.category}
          </p>
          <h1 className="mt-4 font-serif text-3xl leading-[1.12] sm:text-4xl md:text-[2.75rem]">
            {post.title}
          </h1>
          <p className="mt-5 text-sm text-cream/75">
            {formatDate(post.date)} · {post.readMinutes} min read
          </p>
        </div>
      </section>

      <article className="bg-cream pattern-grid px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-ink sm:text-xl">{post.excerpt}</p>
          <GoldDivider className="my-10" />
          <div className="space-y-6 text-sm leading-relaxed text-ink-muted sm:text-base">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-14 flex flex-col items-center gap-4 border-t border-ink/10 pt-10 text-center sm:flex-row sm:justify-center">
            <Link href="/blog" className="btn-outline-olive text-sm">
              More stories
            </Link>
            <Link href="/contact" className="btn-primary text-sm">
              Plan your stay
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}