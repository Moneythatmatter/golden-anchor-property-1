import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blog-content";
import { GoldDivider } from "../ui/GoldDivider";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-olive-dark pt-24 pb-14 text-cream sm:pt-28 sm:pb-16">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-dark/88 via-olive-dark/72 to-olive-dark/90" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="pill-badge">Blog</p>
          <h1 className="mt-6 font-serif text-3xl sm:text-4xl md:text-5xl">
            Stories from the Coast
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-cream/85 sm:text-base">
            Heritage, travel notes, and hospitality from Hotel Golden Anchor —
            Paradeep, Dhamara, and Odisha&apos;s maritime edge.
          </p>
        </div>
      </section>

      <section className="bg-cream pattern-grid px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          {featured ? (
            <article className="heritage-card overflow-hidden p-0 sm:flex sm:max-w-none">
              <Link
                href={`/blog/${featured.slug}`}
                className="relative block aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:w-[44%] sm:min-h-[280px]"
              >
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  className="object-cover transition duration-500 hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, 44vw"
                  priority
                />
              </Link>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-gold uppercase">
                  {featured.category} · Featured
                </p>
                <h2 className="mt-3 font-serif text-2xl text-olive-dark sm:text-3xl">
                  <Link href={`/blog/${featured.slug}`} className="hover:text-gold-dark">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {featured.excerpt}
                </p>
                <p className="mt-4 text-xs text-ink-muted">
                  {formatDate(featured.date)} · {featured.readMinutes} min read
                </p>
                <Link
                  href={`/blog/${featured.slug}`}
                  className="btn-outline-olive mt-6 inline-flex w-fit text-xs sm:text-sm"
                >
                  Read article
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ) : null}

          <GoldDivider className="my-14 sm:my-16" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article key={post.slug} className="heritage-card flex flex-col p-0 overflow-hidden">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover transition duration-500 hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-gold uppercase">
                    {post.category}
                  </p>
                  <h3 className="mt-2 font-serif text-xl leading-snug text-olive-dark">
                    <Link href={`/blog/${post.slug}`} className="hover:text-gold-dark">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 text-xs text-ink-muted">
                    {formatDate(post.date)} · {post.readMinutes} min
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}