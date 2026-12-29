import { GoldDivider } from "./GoldDivider";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  light?: boolean;
  /** Enable GSAP line reveal (property home with HomeMotion only). */
  motion?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  light = false,
  motion = false,
  className = "",
}: SectionHeadingProps) {
  const accentClass = light ? "text-gold-light" : "text-gold-dark";
  const titleClass = light ? "text-cream" : "text-ink";
  const headingClass = `font-serif text-3xl leading-tight sm:text-4xl md:text-[2.75rem] ${titleClass}`;

  return (
    <div className={`text-center ${className}`}>
      <p
        {...(motion ? { "data-scroll-item": true } : {})}
        className={`mb-4 text-[0.65rem] font-semibold tracking-[0.22em] uppercase sm:text-xs sm:tracking-[0.3em] ${
          light ? "text-gold-light" : "text-gold-dark"
        }`}
      >
        {eyebrow}
      </p>
      {motion ? (
        <h2 data-text-reveal className={`overflow-hidden ${headingClass}`}>
          <span data-text-line className="block">
            {title}
          </span>
          {titleAccent ? (
            <span data-text-line className={`block ${accentClass}`}>
              {titleAccent}
            </span>
          ) : null}
        </h2>
      ) : (
        <h2 className={headingClass}>
          <span className="block">{title}</span>
          {titleAccent ? (
            <span className={`block ${accentClass}`}>{titleAccent}</span>
          ) : null}
        </h2>
      )}
      <GoldDivider className="mt-6" />
      {subtitle ? (
        <p
          className={`mx-auto mt-6 max-w-2xl text-sm leading-relaxed sm:text-base ${
            light ? "text-cream/85" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}