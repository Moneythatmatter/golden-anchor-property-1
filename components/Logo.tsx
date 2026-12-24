import Image from "next/image";
import { siteLogo } from "@/lib/brand";

type LogoProps = {
  variant?: "header" | "footer";
  /** @deprecated Logo is shared across group and property pages */
  brand?: "group" | "property";
};

const logoAspect = siteLogo.width / siteLogo.height;

export function Logo({ variant = "header" }: LogoProps) {
  const footer = variant === "footer";

  if (footer) {
    const height = 52;
    return (
      <span className="inline-flex items-center">
        <Image
          src={siteLogo.src}
          alt={siteLogo.alt}
          width={Math.round(height * logoAspect)}
          height={height}
          className="h-auto w-auto max-w-[min(100vw-10rem,300px)] object-contain object-left"
          style={{ height, width: "auto" }}
        />
        <span className="sr-only">{siteLogo.alt}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex h-full max-h-full items-center py-1">
      <Image
        src={siteLogo.src}
        alt={siteLogo.alt}
        width={siteLogo.width}
        height={siteLogo.height}
        className="h-full w-auto max-w-[min(72vw,300px)] object-contain object-left"
        priority
      />
      <span className="sr-only">{siteLogo.alt}</span>
    </span>
  );
}