import { site } from "@/lib/content";

type LogoProps = {
  variant?: "header" | "footer";
};

export function Logo({ variant = "header" }: LogoProps) {
  const footer = variant === "footer";

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full border ${
          footer
            ? "border-cream/25 bg-cream/10"
            : "border-olive-dark/20 bg-olive-dark"
        }`}
      >
        <span
          className={`font-serif text-lg leading-none ${
            footer ? "text-gold-light" : "text-cream"
          }`}
        >
          G
        </span>
      </div>
      <div className="hidden leading-tight sm:block">
        <span
          className={`block font-serif text-sm font-semibold tracking-[0.06em] uppercase ${
            footer ? "text-cream" : "text-olive-dark"
          }`}
        >
          {site.name}
        </span>
        <span
          className={`block text-[0.6rem] tracking-[0.18em] uppercase ${
            footer ? "text-cream/55" : "text-ink-muted"
          }`}
        >
          {site.tagline}
        </span>
      </div>
      <span className="sr-only">{site.name}</span>
    </div>
  );
}