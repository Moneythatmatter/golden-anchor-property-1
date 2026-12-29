"use client";

import Image from "next/image";
import { useOptionalPropertyContent } from "@/contexts/PropertyContext";
import { siteLogo } from "@/lib/brand";

type LogoProps = {
  variant?: "header" | "footer";
  /** @deprecated Logo is shared across group and property pages */
  brand?: "group" | "property";
};

type LogoAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function Logo({ variant = "header" }: LogoProps) {
  const property = useOptionalPropertyContent();
  const footer = variant === "footer";
  const usePropertyLogo = !footer && property?.site.logo;
  const logo: LogoAsset = usePropertyLogo ? property.site.logo! : siteLogo;
  const logoAspect = logo.width / logo.height;

  if (footer) {
    const height = 52;
    return (
      <span className="inline-flex items-center">
        <Image
          src={logo.src}
          alt={logo.alt}
          width={Math.round(height * logoAspect)}
          height={height}
          className="h-auto w-auto max-w-[min(100vw-10rem,300px)] object-contain object-left"
          style={{ height, width: "auto" }}
        />
        <span className="sr-only">{logo.alt}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex h-full max-h-full shrink-0 items-center ${
        usePropertyLogo ? "py-0.5" : "py-1"
      }`}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className={
          usePropertyLogo
            ? "h-full max-h-[3.15rem] w-auto max-w-[min(70vw,280px)] object-contain object-left sm:max-h-[3.35rem] sm:max-w-[min(74vw,300px)]"
            : "h-full w-auto max-w-[min(68vw,280px)] object-contain object-left sm:max-w-[min(72vw,300px)]"
        }
        priority
      />
      <span className="sr-only">{logo.alt}</span>
    </span>
  );
}