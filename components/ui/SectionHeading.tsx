import { GoldDivider } from "./GoldDivider";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  light = false,
  className = "",
}: SectionHeadingProps) {
  const accentClass = light ? "text-gold-light" : "text-gold-dark";
  const titleClass = light ? "text-cream" : "text-ink";

  return (
    <div className={`text-center ${className}`}>
      <p
        data-scroll-item
        className={`mb-4 text-xs font-semibold tracking-[0.3em] uppercase ${
          light ? "text-gold-light" : "text-gold-dark"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        data-text-reveal
        className={`overflow-hidden font-serif text-3xl leading-tight sm:text-4xl md:text-[2.75rem] ${titleClass}`}
      >
        <span data-text-line className="block">
          {title}
        </span>
        {titleAccent ? (
          <span data-text-line className={`block ${accentClass}`}>
            {titleAccent}
          </span>
        ) : null}
      </h2>
      <GoldDivider className="mt-6" />
    </div>
  );
}